"""Project board for the permit-to-work app: where the project stands, on one hand-drawn board.

Rebuild from the repository root:
    python3 docs/boards/build.py               the chalkboard
    python3 docs/boards/build.py whiteboard    the same board on a whiteboard

It is drawn like a lecture board, in handwriting with doodles and sticky notes, so that a business
reader sees at a glance what is being worked on, where the project stands, the next target, any
blockers and the timeline. Writes project-board.svg and a 2x PNG (needs Google Chrome) next to this
file; the whiteboard writes project-board-white.svg and .png. If Pillow is installed, the PNG is cut to
256 colours with dithering, about a seventh of the size. The handwriting uses macOS fonts (Marker Felt,
Noteworthy, Chalkduster, Chalkboard SE); other systems fall back to a cursive font.

The status lives in the data near the top of this file. The counts of decisions, questions and
sources are read from docs/. Change the data in the same commit as the work it shows, then build again.
"""
import math
import os
import random
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
WIDTH, HEIGHT = 3200, 1800

# ── The status of the work: edit here ─────────────────────────────────────────────────
# Status words: done, now, todo. Timeline: done, set (a confirmed date), proposed (a date still to confirm,
# written with a ?), open (no date yet).

AS_OF = "19 Dec 2026"
TITLE = "Permit-to-work · where we stand"
TAGLINE = "A demo app that lets hazardous work at an industrial site start only when it is safe"

ROAD = [  # (step, what it is, status, note, an old note crossed out)
    ("Discovery", "learned the domain from public safety guidance", "done", "12–13 Dec", ""),
    ("BRD", "why we build it, and what it must do", "done", "signed off 18 Dec", "in review"),
    ("FSD", "how the app behaves: screens, flows, roles, rules", "now", "", ""),
    ("TSD", "how we build it: architecture and data", "todo", "", ""),
    ("Build", "data first, then workflows, then screens", "todo", "", ""),
    ("Demo", "the phase 1 demo, and the closing deck", "todo", "", ""),
]

NOW = ("The FSD", "how the app will behave, screen by screen")
NOW_TASKS = [  # (task, status, when)
    ("5 key questions answered", "done", "16 Dec"),
    ("Shape agreed: desktop first, about 12 pages", "done", "18 Dec"),
    ("Outline and sample, checked by the owner", "done", "18 Dec"),
    ("Full draft, for review", "done", "18 Dec"),
    ("First review changes: signing PIN, Isolations", "done", "19 Dec"),
    ("Review and sign-off", "now", "by 28 Dec"),
]
PATH = ["Work order", "Permit", "Isolate", "Safety checks", "Work, hand back", "Close"]

NEXT_TARGET = ("FSD signed off", "and the demo data agreed", "by 28 Dec")
WIN = ("Signed off!", "BRD v1.0", "18 Dec 2026")
BLOCKERS = []  # (what, why) · empty: "none right now"
DECIDE_SOON = [  # (what, when)
    ("Demo data: what the demo site starts with", "by 28 Dec"),
    ("Smallest screen and accessibility level", "with the FSD review"),
    ("Code license", "before the first line of code"),
]
LATER_NOTE = "Later: a product name (today a working name)"

TIMELINE_NOTE = "target dates agreed on 18 Dec"
TIMELINE = [  # (label lines, date, status)
    (["Discovery"], "12–13 Dec", "done"),
    (["BRD", "signed off"], "18 Dec", "done"),
    (["FSD draft"], "18 Dec", "done"),
    (["FSD", "signed off"], "28 Dec", "set"),
    (["Demo data", "agreed"], "28 Dec", "set"),
    (["TSD", "signed off"], "4 Jan 2027", "set"),
    (["Build"], "set after the TSD", "open"),
    (["Phase 1", "demo"], "set after the TSD", "open"),
]

# ── Read from docs/ ───────────────────────────────────────────────────────────────────


def read(relative):
    with open(os.path.join(ROOT, relative)) as handle:
        return handle.read()


def counts():
    decisions = len(re.findall(r"^\| \[DEC-\d+\] \|", read("docs/decisions/decision-log.md"), re.M))
    open_questions = len(re.findall(r"^\| \[OQ-\d+\]\(#oq-\d+\) \|", read("docs/decisions/open-questions.md"), re.M))
    sources = len(re.findall(r"^### S\d+", read("docs/resources/sources.md"), re.M))
    return decisions, open_questions, sources

# ── Looks ─────────────────────────────────────────────────────────────────────────────


THEMES = {
    "whiteboard": dict(
        file="project-board-white", wall="#E7E2D8", frame=("#E6E9ED", "#A7AEB7"), frame_edge="#8A919A",
        surface=("#FEFEFC", "#F0F1EE"), ink="#1F2937", blue="#1D4ED8", red="#D92D20", green="#15803D",
        muted="#6B7280", ghost="#9CA3AF", chalk=False, head_w=0.47, body_w=0.5,
        head="'Marker Felt', 'Chalkboard SE', 'Comic Sans MS', cursive",
        body="Noteworthy, 'Bradley Hand', 'Chalkboard SE', 'Comic Sans MS', cursive",
        ledge=("#D5D9DE", "#9CA3AD")),
    "chalkboard": dict(
        file="project-board", wall="#D9D1C3", frame=("#A06F41", "#6A4220"), frame_edge="#4B2D15",
        surface=("#36513F", "#2A4133"), ink="#F4F1E8", blue="#A9D6FF", red="#FFA3B3", green="#B9F0AA",
        muted="#C5D1C8", ghost="#FFFFFF", chalk=True, head_w=0.66, body_w=0.56,
        head="Chalkduster, 'Chalkboard SE', 'Comic Sans MS', cursive",
        body="'Chalkboard SE', Chalkduster, 'Comic Sans MS', cursive",
        ledge=("#9A6A3E", "#62401F")),
}
STICKY = {"yellow": "#FFF0A0", "pink": "#FFD1E1", "green": "#D2F4C8", "blue": "#D4E9FF"}
STICKY_INK = {"ink": "#1F2937", "red": "#C2261B", "green": "#166534", "blue": "#1D4ED8"}


class Board:
    def __init__(self, theme):
        self.t = THEMES[theme]
        self.parts = []
        self.rng = random.Random(7)  # fixed, so a rebuild draws the same strokes

    def add(self, markup):
        self.parts.append(markup)

    def width(self, value, size, font="body"):
        """A rough estimate of handwriting width, by font."""
        return len(value) * size * (self.t["head_w"] if font == "head" else self.t["body_w"])

    def j(self, amount):
        return self.rng.uniform(-amount, amount)

    # ── strokes ──
    def stroke(self, d, colour, width=4.0, opacity=0.95, dash=""):
        chalk = ' filter="url(#chalk)"' if self.t["chalk"] else ""
        dashed = f' stroke-dasharray="{dash}"' if dash else ""
        self.add(f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="{width}" stroke-linecap="round" '
                 f'stroke-linejoin="round" opacity="{opacity}"{dashed}{chalk}/>')

    def line(self, x1, y1, x2, y2, colour, width=4.0, passes=2, dash="", bow=None):
        length = math.hypot(x2 - x1, y2 - y1)
        bow = length * 0.012 + 1 if bow is None else bow
        for index in range(passes):
            mx, my = (x1 + x2) / 2 + self.j(bow), (y1 + y2) / 2 + self.j(bow)
            d = f"M {x1 + self.j(1.5):.1f},{y1 + self.j(1.5):.1f} Q {mx:.1f},{my:.1f} {x2 + self.j(1.5):.1f},{y2 + self.j(1.5):.1f}"
            self.stroke(d, colour, width if index == 0 else width * 0.6, 0.95 if index == 0 else 0.35, dash)

    def rect(self, x, y, w, h, colour, width=3.5):
        over = 6
        self.line(x - over, y, x + w + over * 0.6, y, colour, width)
        self.line(x + w, y - over * 0.5, x + w, y + h + over, colour, width)
        self.line(x + w + over * 0.5, y + h, x - over * 0.7, y + h, colour, width)
        self.line(x, y + h + over * 0.4, x, y - over, colour, width)

    def loop(self, cx, cy, rx, ry, colour, width=4.0, turns=1.1):
        """A hand-drawn circle around something, overshooting at the end."""
        start = self.rng.uniform(0, math.pi * 2)
        count = 18
        points = []
        for index in range(count + 1):
            angle = start + turns * 2 * math.pi * index / count
            grow = 1 + 0.06 * index / count
            points.append((cx + rx * grow * math.cos(angle) + self.j(3), cy + ry * grow * math.sin(angle) + self.j(3)))
        d = f"M {points[0][0]:.1f},{points[0][1]:.1f}"
        for index in range(1, len(points) - 1):
            mx, my = (points[index][0] + points[index + 1][0]) / 2, (points[index][1] + points[index + 1][1]) / 2
            d += f" Q {points[index][0]:.1f},{points[index][1]:.1f} {mx:.1f},{my:.1f}"
        self.stroke(d, colour, width)

    def underline(self, x1, x2, y, colour, width=4.0, waves=None):
        waves = waves or max(3, int((x2 - x1) / 70))
        step = (x2 - x1) / waves
        d = f"M {x1:.1f},{y:.1f}"
        for index in range(waves):
            d += f" q {step / 2:.1f},{4 + self.j(1.5):.1f} {step:.1f},{self.j(2):.1f}"
        self.stroke(d, colour, width)

    def tick(self, x, y, size, colour, width=5.0):
        d = (f"M {x:.1f},{y + size * 0.5:.1f} Q {x + size * 0.2:.1f},{y + size * 0.7:.1f} {x + size * 0.38:.1f},{y + size:.1f} "
             f"Q {x + size * 0.6:.1f},{y + size * 0.35:.1f} {x + size * 1.1:.1f},{y - size * 0.1:.1f}")
        self.stroke(d, colour, width)

    def arrow(self, x1, y1, x2, y2, colour, width=4.0, curve=0.15, head=20):
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        cx, cy = mx - (y2 - y1) * curve, my + (x2 - x1) * curve
        self.stroke(f"M {x1:.1f},{y1:.1f} Q {cx:.1f},{cy:.1f} {x2:.1f},{y2:.1f}", colour, width)
        angle = math.atan2(y2 - cy, x2 - cx)
        for side in (-1, 1):
            a = angle + math.pi - side * 0.45
            self.line(x2, y2, x2 + head * math.cos(a), y2 + head * math.sin(a), colour, width, passes=1, bow=1)

    # ── writing ──
    def write(self, x, y, value, size, colour, font="body", anchor="start", tilt=None):
        tilt = self.rng.uniform(-0.5, 0.5) if tilt is None else tilt
        chalk = ' filter="url(#chalk)"' if self.t["chalk"] else ""
        family = self.t["head"] if font == "head" else self.t["body"]
        value = value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
        self.add(f'<text x="{x:.1f}" y="{y:.1f}" font-family="{family}" font-size="{size}" fill="{colour}" '
                 f'text-anchor="{anchor}" transform="rotate({tilt:.2f} {x:.1f} {y:.1f})"{chalk}>{value}</text>')

    def sticky_text(self, x, y, value, size, colour="ink", font="body", anchor="start"):
        """Text on a sticky note: always dark, never chalky."""
        family = self.t["head"] if font == "head" else self.t["body"]
        if self.t["chalk"]:
            family = "'Marker Felt', 'Chalkboard SE', cursive" if font == "head" else "Noteworthy, 'Chalkboard SE', cursive"
        value = value.replace("&", "&amp;")
        self.add(f'<text x="{x:.1f}" y="{y:.1f}" font-family="{family}" font-size="{size}" fill="{STICKY_INK[colour]}" text-anchor="{anchor}">{value}</text>')

    # ── things on the board ──
    def sticky(self, x, y, w, h, colour, angle):
        """Opens a group for a sticky note; close it with end()."""
        cx, cy = x + w / 2, y + h / 2
        self.add(f'<g transform="rotate({angle} {cx:.1f} {cy:.1f})">')
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{STICKY[colour]}" filter="url(#shadow)"/>')
        self.add(f'<rect x="{x}" y="{y + h * 0.78:.1f}" width="{w}" height="{h * 0.22:.1f}" fill="url(#curl)"/>')
        self.add(f'<rect x="{cx - 55:.1f}" y="{y - 14}" width="110" height="30" fill="#FFFFFF" opacity="0.55" '
                 f'transform="rotate({self.j(4):.1f} {cx:.1f} {y:.1f})"/>')

    def end(self):
        self.add("</g>")

    def star(self, cx, cy, r, colour):
        points = []
        for index in range(11):
            radius = r if index % 2 == 0 else r * 0.45
            angle = -math.pi / 2 + index * math.pi / 5
            points.append(f"{cx + radius * math.cos(angle) + self.j(2):.1f},{cy + radius * math.sin(angle) + self.j(2):.1f}")
        self.stroke("M " + " L ".join(points), colour, 3.5)

    def smiley(self, cx, cy, r, colour):
        self.loop(cx, cy, r, r, colour, 3.5, 1.02)
        for side in (-1, 1):
            self.stroke(f"M {cx + side * r * 0.35:.1f},{cy - r * 0.3:.1f} l 0.1,4", colour, 5)
        self.stroke(f"M {cx - r * 0.5:.1f},{cy + r * 0.15:.1f} Q {cx:.1f},{cy + r * 0.75:.1f} {cx + r * 0.5:.1f},{cy + r * 0.12:.1f}", colour, 3.5)

    def bulb(self, cx, cy, r, colour):
        self.loop(cx, cy, r, r * 1.05, colour, 3.2, 1.0)
        self.line(cx - r * 0.45, cy + r * 1.05, cx - r * 0.4, cy + r * 1.6, colour, 3, passes=1)
        self.line(cx + r * 0.45, cy + r * 1.05, cx + r * 0.4, cy + r * 1.6, colour, 3, passes=1)
        self.line(cx - r * 0.42, cy + r * 1.35, cx + r * 0.42, cy + r * 1.35, colour, 3, passes=1)
        self.line(cx - r * 0.4, cy + r * 1.6, cx + r * 0.4, cy + r * 1.6, colour, 3, passes=1)
        for angle in (-150, -115, -90, -65, -30):
            a = math.radians(angle)
            self.line(cx + r * 1.35 * math.cos(a), cy + r * 1.35 * math.sin(a), cx + r * 1.85 * math.cos(a), cy + r * 1.85 * math.sin(a), colour, 3, passes=1)

    def figure(self, x, y, colour):
        """A stick figure at (x, y): feet on y, pointing left."""
        self.loop(x, y - 92, 15, 16, colour, 3.5, 1.0)
        self.line(x, y - 76, x + 2, y - 30, colour, 3.5, passes=1)
        self.line(x + 2, y - 30, x - 16, y, colour, 3.5, passes=1)
        self.line(x + 2, y - 30, x + 20, y, colour, 3.5, passes=1)
        self.line(x, y - 64, x - 48, y - 78, colour, 3.5, passes=1)
        self.line(x, y - 64, x + 26, y - 46, colour, 3.5, passes=1)

    def rocket(self, cx, cy, s, colour):
        self.add(f'<g transform="rotate(38 {cx} {cy})">')
        self.stroke(f"M {cx},{cy - s} Q {cx + s * 0.45},{cy - s * 0.3} {cx + s * 0.3},{cy + s * 0.6} L {cx - s * 0.3},{cy + s * 0.6} "
                    f"Q {cx - s * 0.45},{cy - s * 0.3} {cx},{cy - s}", colour, 3.5)
        self.loop(cx, cy - s * 0.25, s * 0.15, s * 0.15, colour, 3, 1.0)
        self.stroke(f"M {cx - s * 0.32},{cy + s * 0.25} L {cx - s * 0.6},{cy + s * 0.75} L {cx - s * 0.3},{cy + s * 0.6}", colour, 3.2)
        self.stroke(f"M {cx + s * 0.32},{cy + s * 0.25} L {cx + s * 0.6},{cy + s * 0.75} L {cx + s * 0.3},{cy + s * 0.6}", colour, 3.2)
        for dx in (-0.15, 0, 0.15):
            self.stroke(f"M {cx + s * dx},{cy + s * 0.7} q {self.j(4):.1f},{s * 0.2:.1f} {self.j(3):.1f},{s * 0.4:.1f}", self.t["red"], 3)
        self.add("</g>")

    def smudge(self, cx, cy, rx, ry, opacity):
        """A trace of something wiped off earlier."""
        self.add(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{self.t["ghost"]}" opacity="{opacity}" filter="url(#blur)"/>')

    # ── frame, surface, ledge ──
    def frame(self):
        t = self.t
        defs = f"""<defs>
<linearGradient id="frame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{t['frame'][0]}"/><stop offset="1" stop-color="{t['frame'][1]}"/></linearGradient>
<linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{t['surface'][0]}"/><stop offset="1" stop-color="{t['surface'][1]}"/></linearGradient>
<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.45" stop-color="#ffffff" stop-opacity="{0.03 if t['chalk'] else 0.5}"/><stop offset="0.6" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
<linearGradient id="ledge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{t['ledge'][0]}"/><stop offset="1" stop-color="{t['ledge'][1]}"/></linearGradient>
<linearGradient id="curl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.07"/></linearGradient>
<filter id="shadow" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="3" dy="6" stdDeviation="5" flood-color="#000000" flood-opacity="0.22"/></filter>
<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="chalk" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="noise"/>
<feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.2 2.05" result="grain"/>
<feComposite in="SourceGraphic" in2="grain" operator="in"/></filter>
<filter id="dust"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 -0.35"/></filter>
</defs>"""
        self.add(defs)
        self.add(f'<rect width="{WIDTH}" height="{HEIGHT}" fill="{t["wall"]}"/>')
        self.add(f'<rect x="34" y="34" width="{WIDTH - 68}" height="1666" rx="16" fill="url(#frame)" stroke="{t["frame_edge"]}" stroke-width="2" filter="url(#shadow)"/>')
        self.add(f'<rect x="60" y="60" width="{WIDTH - 120}" height="1614" rx="6" fill="url(#surface)"/>')
        if t["chalk"]:
            self.add(f'<rect x="60" y="60" width="{WIDTH - 120}" height="1614" rx="6" filter="url(#dust)" opacity="0.10"/>')
        self.add(f'<rect x="60" y="60" width="{WIDTH - 120}" height="1614" rx="6" fill="url(#sheen)"/>')
        self.add(f'<rect x="60" y="60" width="{WIDTH - 120}" height="1614" rx="6" fill="none" stroke="#000000" stroke-opacity="0.12" stroke-width="2"/>')
        for cx, cy, rx, ry, opacity in ((2480, 1250, 260, 70, 0.10), (1700, 230, 320, 50, 0.08), (640, 1600, 280, 40, 0.07), (2900, 760, 120, 90, 0.07)):
            self.smudge(cx, cy, rx, ry, opacity if t["chalk"] else opacity * 0.7)

    def ledge(self):
        t = self.t
        self.add(f'<rect x="420" y="1688" width="2360" height="36" rx="8" fill="url(#ledge)" filter="url(#shadow)"/>')
        if t["chalk"]:
            for x, colour, w in ((700, "#FAF8F0", 78), (830, "#FFE89A", 64), (945, "#FFC1CF", 58), (1060, "#FAF8F0", 40)):
                self.add(f'<rect x="{x}" y="1676" width="{w}" height="13" rx="6" fill="{colour}" filter="url(#shadow)"/>')
            self.add('<rect x="2300" y="1650" width="190" height="34" rx="6" fill="#8B5E34" filter="url(#shadow)"/>')
            self.add('<rect x="2300" y="1676" width="190" height="12" rx="3" fill="#E9E6DD"/>')
        else:
            for x, cap in ((720, "#1F2937"), (930, "#1D4ED8"), (1140, "#D92D20"), (1350, "#15803D")):
                self.add(f'<rect x="{x}" y="1664" width="180" height="24" rx="11" fill="#F7F7F5" stroke="#C9CDD2" stroke-width="1.5" filter="url(#shadow)"/>')
                self.add(f'<rect x="{x + 128}" y="1663" width="56" height="26" rx="11" fill="{cap}"/>')
                self.add(f'<rect x="{x + 20}" y="1670" width="70" height="12" rx="4" fill="{cap}" opacity="0.15"/>')
            self.add('<rect x="2280" y="1640" width="200" height="34" rx="8" fill="#3F4A57" filter="url(#shadow)"/>')
            self.add('<rect x="2280" y="1670" width="200" height="16" rx="4" fill="#C8CCD1"/>')

    def svg(self):
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{WIDTH}" height="{HEIGHT}" viewBox="0 0 {WIDTH} {HEIGHT}">\n')
        return head + "\n".join(self.parts) + "\n</svg>\n"


# ── The board ─────────────────────────────────────────────────────────────────────────


def top(b):
    t = b.t
    b.write(120, 178, TITLE, 74, t["ink"], "head", tilt=-0.6)
    b.underline(118, 118 + b.width(TITLE, 74, "head") + 20, 206, t["blue"], 5)
    b.underline(140, 118 + b.width(TITLE, 74, "head") - 30, 222, t["blue"], 3)
    b.write(124, 270, TAGLINE, 31, t["muted"], tilt=-0.3)
    box_w = b.width(AS_OF, 44, "head") + 50
    b.write(3060, 150, AS_OF, 44, t["ink"], "head", "end", tilt=1.2)
    b.rect(3080 - box_w, 100, box_w, 72, t["red"], 3)
    b.write(3080 - box_w - 14, 146, "as of", 26, t["muted"], anchor="end", tilt=0)


def road(b):
    t = b.t
    b.write(110, 368, "1.  Where we stand", 48, t["ink"], "head")
    b.underline(112, 112 + b.width("1.  Where we stand", 48, "head"), 386, t["red"], 4)
    node_x, first_y, step = 150, 450, 130
    now_index = next(index for index, item in enumerate(ROAD) if item[2] == "now")
    for index in range(len(ROAD) - 1):
        y1, y2 = first_y + index * step + 22, first_y + (index + 1) * step - 22
        if index < now_index:
            b.line(node_x, y1, node_x, y2, t["green"], 6)
        else:
            b.line(node_x, y1, node_x, y2, t["ink"], 3.5, dash="10 12")
    for index, (name, what, status, note, old) in enumerate(ROAD):
        y = first_y + index * step
        if status == "done":
            b.add(f'<circle cx="{node_x}" cy="{y}" r="20" fill="{t["green"]}" opacity="0.9"/>')
            b.tick(node_x - 10, y - 9, 18, "#ffffff" if not t["chalk"] else t["surface"][1], 4.5)
        elif status == "now":
            b.add(f'<circle cx="{node_x}" cy="{y}" r="20" fill="{t["blue"]}" opacity="0.9"/>')
            b.add(f'<circle cx="{node_x}" cy="{y}" r="7" fill="{t["surface"][0]}"/>')
        else:
            b.loop(node_x, y, 19, 19, t["ink"], 3.5, 1.02)
        colour = t["blue"] if status == "now" else t["ink"]
        b.write(195, y + 12, name, 44, colour, "head")
        b.write(198, y + 50, what, 25, t["muted"])
        after = 195 + b.width(name, 44, "head") + 34
        if old:
            b.write(after, y + 8, old, 28, t["muted"], tilt=0)
            b.line(after - 4, y - 1, after + b.width(old, 28) + 6, y + 1, t["red"], 3.5, passes=1)
            after += b.width(old, 28) + 26
        if note:
            b.write(after, y + 8, note + " ✓", 30, t["green"])
        if status == "now":
            b.loop(195 + b.width(name, 44, "head") / 2, y - 4, b.width(name, 44, "head") / 2 + 28, 29, t["red"], 4)
            b.figure(890, y + 96, t["red"])
            b.write(905, y - 34, "we are here!", 34, t["red"], "head", "middle", tilt=-3)
            b.arrow(840, y + 18, 195 + b.width(name, 44, "head") + 45, y + 4, t["red"], 4, 0.12)
        if name == "Demo":
            b.star(195 + b.width(name, 44, "head") + 40, y - 6, 18, t["blue"])


def working_now(b):
    t = b.t
    x0 = 1125
    b.write(x0, 368, "2.  Working on now", 48, t["ink"], "head")
    b.underline(x0 + 2, x0 + b.width("2.  Working on now", 48, "head"), 386, t["red"], 4)
    b.write(x0, 462, NOW[0], 52, t["blue"], "head", tilt=-1)
    b.loop(x0 + b.width(NOW[0], 52, "head") / 2, 446, b.width(NOW[0], 52, "head") / 2 + 26, 40, t["blue"], 3.5)
    b.write(x0 + b.width(NOW[0], 52, "head") + 50, 458, "= " + NOW[1], 30, t["ink"])
    y = 540
    for task, status, when in NOW_TASKS:
        b.rect(x0 + 4, y - 26, 32, 32, t["ink"], 3)
        colour = t["ink"]
        if status == "done":
            b.tick(x0 + 6, y - 32, 30, t["green"], 5.5)
        elif status == "now":
            b.arrow(x0 - 46, y - 10, x0 - 2, y - 10, t["blue"], 4, 0.05, 14)
            colour = t["blue"]
        b.write(x0 + 56, y, task, 31, colour)
        if when:
            tone = t["red"] if status == "now" else t["muted"]
            label = "← " + when if status == "now" else when
            b.write(x0 + 940, y, label, 28, tone, anchor="end")
        y += 58
    b.underline(x0, x0 + 930, y - 18, t["muted"], 2.5)
    b.write(x0, y + 40, "Phase 1 gives one complete, safe path:", 31, t["ink"], "head")
    box_w, box_h, gap = 258, 66, 78
    row1_y, row2_y = y + 78, y + 196
    xs = [x0 + index * (box_w + gap) for index in range(3)]
    places = [(xs[0], row1_y), (xs[1], row1_y), (xs[2], row1_y), (xs[2], row2_y), (xs[1], row2_y), (xs[0], row2_y)]
    for index, (label, (bx, by)) in enumerate(zip(PATH, places)):
        b.rect(bx, by, box_w, box_h, t["ink"], 3)
        b.write(bx + box_w / 2, by + 43, label, 28, t["ink"], anchor="middle")
    for index in range(len(places) - 1):
        (ax, ay), (bx, by) = places[index], places[index + 1]
        if ay == by and bx > ax:
            b.arrow(ax + box_w + 10, ay + box_h / 2, bx - 12, by + box_h / 2, t["blue"], 3.5, 0.08, 14)
        elif ay == by:
            b.arrow(ax - 10, ay + box_h / 2, bx + box_w + 12, by + box_h / 2, t["blue"], 3.5, -0.08, 14)
        else:
            b.arrow(ax + box_w + 14, ay + box_h / 2, bx + box_w + 14, by + box_h / 2, t["blue"], 3.5, -0.45, 14)


def next_up(b, decisions, open_questions, sources):
    t = b.t
    x0 = 2160
    b.write(x0, 368, "3.  Next up and blockers", 48, t["ink"], "head")
    b.underline(x0 + 2, x0 + b.width("3.  Next up and blockers", 48, "head"), 386, t["red"], 4)

    b.sticky(x0 + 20, 430, 440, 300, "yellow", -2.5)
    b.sticky_text(x0 + 46, 486, "NEXT TARGET", 30, "red", "head")
    b.sticky_text(x0 + 46, 560, NEXT_TARGET[0], 54, "ink", "head")
    b.sticky_text(x0 + 46, 612, NEXT_TARGET[1], 32)
    b.sticky_text(x0 + 46, 678, NEXT_TARGET[2], 36, "blue", "head")
    b.end()
    b.star(x0 + 470, 440, 26, t["red"])

    b.sticky(x0 + 520, 455, 380, 250, "green", 3)
    b.sticky_text(x0 + 548, 515, WIN[0], 44, "green", "head")
    b.sticky_text(x0 + 548, 575, WIN[1], 34)
    b.sticky_text(x0 + 548, 625, WIN[2], 28)
    b.end()
    b.smiley(x0 + 840, 650, 26, t["green"] if not t["chalk"] else "#166534")

    y = 820
    b.write(x0, y, "Blockers:", 44, t["red"], "head")
    if BLOCKERS:
        for what, why in BLOCKERS:
            y += 46
            b.write(x0 + 30, y, f"• {what}: {why}", 29, t["red"])
    else:
        after = x0 + b.width("Blockers:", 44, "head") + 28
        b.write(after, y, "none right now", 36, t["green"], "head")
        b.smiley(after + b.width("none right now", 36, "head") + 40, y - 12, 22, t["green"])
    y += 70
    b.write(x0, y, "Decide before the build:", 31, t["ink"], "head")
    for what, when in DECIDE_SOON:
        y += 48
        b.write(x0 + 22, y, f"• {what}", 28, t["ink"])
        b.write(x0 + 50, y + 34, when, 24, t["muted"])
        y += 30
    y += 52
    b.write(x0 + 22, y, LATER_NOTE, 24, t["muted"])

    y += 78
    b.bulb(x0 + 26, y - 14, 18, t["blue"])
    b.write(x0 + 72, y, f"{decisions} decisions made · {open_questions} open question{'s' if open_questions != 1 else ''} · {sources} public sources", 28, t["ink"])


def timeline(b):
    t = b.t
    b.write(110, 1272, "4.  Timeline", 48, t["ink"], "head")
    b.underline(112, 112 + b.width("4.  Timeline", 48, "head"), 1290, t["red"], 4)
    b.write(112 + b.width("4.  Timeline", 48, "head") + 40, 1268, TIMELINE_NOTE, 26, t["muted"], tilt=-0.4)
    line_y, x_start, x_end = 1470, 150, 3050
    xs = [300 + index * (2560 / (len(TIMELINE) - 1)) for index in range(len(TIMELINE))]
    last_done = max(index for index, item in enumerate(TIMELINE) if item[2] == "done")
    today_x = (xs[last_done] + xs[last_done + 1]) / 2
    b.line(x_start, line_y, x_end, line_y, t["ink"], 5, bow=4)
    b.arrow(x_end - 60, line_y, x_end + 10, line_y, t["ink"], 5, 0, 24)
    b.line(x_start, line_y, today_x, line_y - 1, t["green"], 9, passes=1, bow=2)
    b.write(today_x, 1340, "today", 34, t["red"], "head", "middle", tilt=-2)
    b.arrow(today_x + 4, 1352, today_x, line_y - 16, t["red"], 4, 0.1, 16)
    for x, (labels, date, status) in zip(xs, TIMELINE):
        b.line(x, line_y - 20, x + 1, line_y + 20, t["ink"], 4.5, passes=1, bow=1)
        colour = {"done": t["green"], "set": t["blue"], "proposed": t["muted"], "open": t["muted"]}[status]
        for row, label in enumerate(labels):
            b.write(x, line_y - 40 - (len(labels) - 1 - row) * 36, label, 32, t["ink"], "head", "middle")
        b.write(x, line_y + 58, date, 30, colour, anchor="middle")
        if status == "done":
            b.tick(x - 16, line_y + 74, 26, t["green"], 4.5)
    b.rocket(xs[-1] + 150, line_y - 70, 46, t["ink"])
    key = "key:  ✓ done   →  now"
    if any(status == "proposed" for _, _, status in TIMELINE):
        key += "   ?  date still to confirm"
    b.write(3070, 1632, key, 26, t["muted"], anchor="end", tilt=0)


def separators(b):
    t = b.t
    for x in (1070, 2110):
        b.line(x, 320, x + 4, 1180, t["muted"], 2.5, passes=1, bow=6)
    b.line(100, 1215, 3100, 1212, t["muted"], 2.5, passes=1, bow=6)


def board(theme):
    decisions, open_questions, sources = counts()
    b = Board(theme)
    b.frame()
    top(b)
    separators(b)
    road(b)
    working_now(b)
    next_up(b, decisions, open_questions, sources)
    timeline(b)
    b.ledge()
    svg_path = os.path.join(HERE, b.t["file"] + ".svg")
    with open(svg_path, "w") as handle:
        handle.write(b.svg())
    png_path = svg_path[:-4] + ".png"
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2",
                    f"--window-size={WIDTH},{HEIGHT}", f"--screenshot={png_path}", "file://" + svg_path],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    shrink(png_path)
    print(png_path)


def shrink(png_path):
    """Cut the PNG to 256 colours, dithered so the board's shading stays smooth. Skipped without Pillow."""
    try:
        from PIL import Image
    except ImportError:
        print("Pillow is not installed: the PNG is kept at full size")
        return
    with Image.open(png_path) as image:
        small = image.convert("RGB").quantize(colors=256, method=Image.Quantize.FASTOCTREE,
                                               dither=Image.Dither.FLOYDSTEINBERG)
    small.save(png_path, optimize=True)


if __name__ == "__main__":
    board(sys.argv[1] if len(sys.argv) > 1 else "chalkboard")
