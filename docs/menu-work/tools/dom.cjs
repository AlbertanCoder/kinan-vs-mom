// dom.cjs <port> <size> <page> <selector> : outerHTML (short) of the first match
const fs = require('fs'); let s = fs.readFileSync(__dirname + '/skel.cjs', 'utf8');
const [,, port, z, page, sel, n] = process.argv; process.argv = [process.argv[0], process.argv[1], port, z, '/dev/shm/kvm/cr/sk', '^(' + page + ')$'];
const a = s.indexOf("await p.evaluate((D) => {"), b = s.indexOf("+(process.env.D || 5))", a); s = s.slice(0, a) + "await p.evaluate((q) => [...document.querySelectorAll(q)].slice(0, 1).map((e) => e.outerHTML.replace(/ (aria-[a-z]+|style|title|src|d)=\"[^\"]*\"/g, '')).join('\\n'), " + JSON.stringify(sel) + ")" + s.slice(b + "+(process.env.D || 5))".length);
fs.writeFileSync('/tmp/claude-0/s/510948832596/scratchpad/ui1/_dom.cjs', s.replace("require('playwright')", "require('playwright')")); require('module')._load('/tmp/claude-0/s/510948832596/scratchpad/ui1/_dom.cjs', null, true);
