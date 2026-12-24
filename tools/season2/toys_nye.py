"""THE TOYS OF THE NEW YEAR'S EVE LEVELS: one to a level, each used three times: safe, then something can go wrong, then with a thought in
it. What they do is in index.html (PAST MOM'S BEDTIME, THE TOYS); here is where they stand. They run on the toy frame of Christmas World 4:
every dx is columns from where the piece starts, every h rows over the floor; `bank` and `way` are the robot's footholds."""
from shapes import seen, gold, sh
from toys_w4 import toy, top, pit, wall

# ---- 1 THE AIRPLANE SPOON
def spoon1(a, visible=None):    # safe: over the harbour, nothing in the way, a garland of sparklers that goes up and down
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 25); a.g(x + 26, x + 31)
    a.cand([[x + 11 + k, 9 - r] for k, r in enumerate((0, 1, 2, 3, 4, 4, 3, 2, 1, 0, 0))]); visible and seen(a, x + 18, 3, visible)
    toy(a, 'spoon', x, 32, **{'from': 7, 'to': 21.8}, pw=4, h0=.4, h1=.4, lo=.4, hi=4.2, bank=[0, 7], way=[['pad', 0], ['at', 26, 31, 0]])
def spoon2(a):                  # supper is on it now, and bin chickens come for it: over them or under them
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 40); a.g(x + 41, x + 47)
    a.cand([[x + 14 + 2 * k, 5 if k % 4 < 2 else 9] for k in range(12)])
    toy(a, 'spoon', x, 48, **{'from': 7, 'to': 36.8}, pw=4, h0=.4, h1=.4, lo=.4, hi=5.4, food=5, birds=[[.16, 3], [.38, .9], [.58, 4.6], [.74, 1.2]], bank=[0, 7], way=[['pad', 0], ['at', 41, 47, 0]])
def spoon3(a, golden=True):     # over a tower, under a cloud, over a tower again; the golden one hangs over the cloud
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 46); a.g(x + 47, x + 53)
    a.cand([[x + 15, 5], [x + 17, 5], [x + 19, 5], [x + 26, 10], [x + 28, 10], [x + 30, 10], [x + 37, 6], [x + 39, 6], [x + 41, 8]])
    if golden: gold(a, x + 27, 2)
    toy(a, 'spoon', x, 54, **{'from': 7, 'to': 42.8}, pw=4, h0=.4, h1=.4, lo=.4, hi=8, food=5, rocks=[[17, 19, 0, 3.6], [26, 30, 4, 6], [37, 39, 0, 3]], birds=[[.3, 5.6], [.66, 1]], bank=[0, 7], way=[['pad', 0], ['at', 47, 53, 0]])
