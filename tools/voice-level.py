"""Every voice about as loud as the others (2026-12-28). The first recordings with an effect on them (Glitchy, the robots, Mirror Kinan) came out up to
15 dB quieter than the family: Glitchy could hardly be heard over the music. This raises the quiet ones INSIDE the mp3: every frame carries its own volume
(global_gain, steps of 1.5 dB), so nothing is decoded or squeezed again, the sound itself, its length and the size of the file stay exactly the same.
usage: python tools/voice-level.py <repo> [--fix] [--under=-22] [--to=-19]
Without --fix it only lists what is too quiet. Needs ffmpeg for the measuring."""
import os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

RATES = {1: [None, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], 2: [None, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]}
HZ = {3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000]}

def frames(b):
    """where each frame starts, its length, and the bit places of its volumes"""
    i = 0
    if b[:3] == b'ID3': i = 10 + ((b[6] & 127) << 21 | (b[7] & 127) << 14 | (b[8] & 127) << 7 | b[9] & 127)
    while i + 4 <= len(b):
        if b[i] != 255 or b[i + 1] & 0xE0 != 0xE0: i += 1; continue
        ver, layer, crc = b[i + 1] >> 3 & 3, b[i + 1] >> 1 & 3, not b[i + 1] & 1
        br, sr = b[i + 2] >> 4, b[i + 2] >> 2 & 3
        if ver == 1 or layer != 1 or br in (0, 15) or sr == 3: i += 1; continue
        one = ver == 3; n = (144 if one else 72) * RATES[1 if one else 2][br] * 1000 // HZ[ver][sr] + (b[i + 2] >> 1 & 1)
        ch = 1 if b[i + 3] >> 6 == 3 else 2; side = i + 4 + (2 if crc else 0)
        size = (17 if ch == 1 else 32) if one else (9 if ch == 1 else 17)
        if b[side + size:side + size + 4] not in (b'Xing', b'Info') and i + n <= len(b):
            head = (9 + (5 if ch == 1 else 3) + 4 * ch) if one else (8 + (1 if ch == 1 else 2))
            yield i, n, [side * 8 + head + k * (59 if one else 63) + 21 for k in range((2 if one else 1) * ch)], crc
        i += n

def louder(path, steps):
    b = bytearray(open(path, 'rb').read()); k = 0
    for _, _, places, crc in frames(b):
        if crc: raise SystemExit(path + ': has a checksum in its frames, left alone')
        for p in places:
            w = b[p >> 3] << 8 | b[(p >> 3) + 1]; s = 8 - (p & 7); g = w >> s & 255
            if not g: continue   # a silent frame
            g = max(1, min(255, g + steps)); w = w & ~(255 << s) | g << s; b[p >> 3], b[(p >> 3) + 1] = w >> 8, w & 255; k += 1
    open(path, 'wb').write(b); return k

def measure(path):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-stream_loop', '3', '-i', path, '-af', 'volumedetect,ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m, p = re.findall(r'I:\s+(-?[\d.]+) LUFS', e), re.findall(r'max_volume: (-?[\d.]+) dB', e)
    return path, float(m[-1]) if m else None, float(p[-1]) if p else 0.0

if __name__ == '__main__':
    repo = sys.argv[1]; opt = lambda n, d: next((float(a.split('=')[1]) for a in sys.argv if a.startswith('--' + n + '=')), d)
    under, to, fix = opt('under', -22.0), opt('to', -19.0), '--fix' in sys.argv
    files = [os.path.join(d, f) for q in ('audio', 'vo') for d, _, n in os.walk(os.path.join(repo, q)) for f in n if f.endswith('.mp3')]
    with ThreadPoolExecutor(3) as ex: got = list(ex.map(measure, files))
    low = [(p, l, k) for p, l, k in got if l is not None and l < under]; n = 0
    for p, l, k in sorted(low, key=lambda q: q[1]):
        steps = int(min(to - l, -1.0 - k) / 1.5 + 1e-6)   # never past the top
        print(f'{l:6.1f} LUFS, top {k:5.1f} dB, +{steps * 1.5:4.1f} dB  {os.path.relpath(p, repo)}')
        if fix and steps > 0: louder(p, steps); n += 1
    print(len(files), 'recordings,', len(low), 'quieter than', under, '| made louder:', n)
