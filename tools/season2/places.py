"""WHAT IS IN THE HOLES, THE POOLS AND THE DARK of Worlds 12 to 15 (2026-12-25, a blind review: "built from one kit"). Only names: what they look like is painted in
index.html ("THE PLACES OF WORLDS 12 TO 15": S2_PITS, S2_POOLS, S2_LIGHTS). An act takes the last name of its level's list when the list is shorter."""
PITS = {
    '12-1': ['syrup', 'syrup', 'glitch'],   # Shad says it there: "The portal glitch is bending this place, bud. Jump the purple gaps!"
    '12-2': ['chai'], '12-3': ['spice'], '12-4': ['dye'], '12-fort': ['moat'], '12-5': ['oil'], '12-6': ['crabs'], '12-7': ['swamp'], '12-8': ['drain'], '12-castle': ['surf'],
    '13-1': ['neon'], '13-2': ['rails'], '13-3': ['shoots'], '13-4': ['foxfire'], '13-fort': ['floes'], '13-5': ['ramen', 'ramen', 'coolant'], '13-6': ['matcha'], '13-7': ['hell'], '13-8': ['crack'],
    '13-castle': ['kappa'], '13-secret': ['petals'],
    '14-1': ['mole'], '14-2': ['obsidian'], '14-3': ['salsa'], '14-4': ['tar'], '14-fort': ['snapper'], '14-5': ['crystal'], '14-6': ['ofrenda'], '14-7': ['cactus'], '14-secret': ['agave'], '14-8': ['lava'], '14-castle': ['lava'],
    '15-1': ['onion', 'onion', 'soot'], '15-2': ['weir'], '15-3': ['boo'], '15-4': ['roses'], '15-fort': ['soot'], '15-5': ['honey'], '15-6': ['sands'], '15-7': ['fondue'], '15-8': ['bulbs'], '15-secret': ['paint'],
    '15-castle': ['glitch'],   # the portal's own core: this is where the glitch comes from
}
POOLS = {
    '12-2': 'sarovar', '12-3': 'haveli', '12-5': 'stepwell', '12-6': 'backwater', '12-7': 'mangrove', '12-secret': 'moonpool',
    '13-1': 'goldfish', '13-3': 'bamboo', '13-6': 'koi', '13-7': 'tub', '13-secret': 'lanterns',
    '14-2': 'serpent', '14-3': 'canal', '14-5': 'cenote', '14-secret': 'cenote',
    '15-1': 'fountain', '15-2': 'lock', '15-3': 'cistern', '15-4': 'basin', '15-6': 'sea', '15-7': 'icelake', '15-castle': 'tank', '15-secret': 'lilies',
}
LIGHTS = {'12-5': 'oil', '13-5': 'paper', '14-5': 'candle', '15-3': 'moon'}
def of(table, lid, k):
    v = table.get(lid)
    return v if v is None or isinstance(v, str) else v[min(k, len(v) - 1)]
