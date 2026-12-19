"""Figures for the FSD: four user flows in the project's diagram style, and four wireframes.

Rebuild from the repository root:
    python3 tools/fsd/figures.py

Writes SVG and 2x PNG files into docs/specs/figures/. The flows use tools/diagrams.py (grid canvas,
labelled arrows, a legend). The wireframes are plain grey layouts: they show where things sit on a
screen, not how it looks. Every name in them is made up.
"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from diagrams import CHROME, FONT, Canvas  # noqa: E402

OUT = os.path.join(ROOT, "docs", "specs", "figures")

# ── Flows ─────────────────────────────────────────────────────────────────────────────


def lanes(canvas, top, height, names, left=45, label_w=140):
    """Swimlanes: one row per role, the role's name in a box on the left. Returns each lane's centre y."""
    centres = []
    for index, (name, kind) in enumerate(names):
        y = top + index * height
        canvas.add(f'<rect x="{left}" y="{y}" width="{canvas.width - 2 * left}" height="{height}" '
                   f'fill="#ffffff" fill-opacity="{0.55 if index % 2 == 0 else 0.2}" stroke="#d1d5db" stroke-width="1"/>')
        canvas.box(left + 6, y + 9, label_w - 12, height - 18, kind, name, title_size=13)
        centres.append(y + height / 2)
    return centres


def figure_1():
    """From work order to closed permit: who does what, lane by lane."""
    canvas = Canvas(1740, 870, "From work order to closed permit",
                    "The main path in phase 1 · each lane is a role · the issue step waits for three things (FR-19 to FR-29)")
    top, lane_h, box_w, box_h = 105, 74, 112, 62
    c = lanes(canvas, top, lane_h, [
        (["Work orders", "via the API"], "external"), (["Originator"], "people"), (["Issuing", "authority"], "people"),
        (["Permit", "authoriser"], "people"), (["Isolating", "authority"], "people"), (["Area", "authority"], "people"),
        (["Performing", "authority"], "people")])
    col = [200 + index * 124 for index in range(12)]

    def step(column, lane, lines, sub=None, kind="step"):
        canvas.box(col[column], c[lane] - box_h / 2, box_w, box_h, kind, lines, sub, title_size=13)

    step(0, 0, ["Work order", "released"], kind="external")
    step(1, 1, ["Create from", "work order"])
    step(2, 2, ["Prepare"], "visit, risk, checklist")
    step(3, 3, ["Authorise"], "high-hazard only")
    step(4, 4, ["Isolate"], "approve, prove")
    step(4, 5, ["Agree to", "the work"])
    step(5, 2, ["Issue"], "gate: 10 checks", kind="core")
    step(6, 6, ["Accept, brief", "the crew"])
    step(8, 6, ["Hand back"], "work complete")
    step(9, 2, ["Accept", "hand-back"], "links released")
    step(10, 4, ["Remove", "points"], "reinstate plant")
    step(11, 5, ["Close"], "plant accepted", kind="core")

    half = box_h / 2
    canvas.arrow([(312, c[0]), (380, c[0]), (380, c[1] - half)], "flow", "eligible", (386, c[0] + 30), "start")
    canvas.arrow([(436, c[1]), (504, c[1]), (504, c[2] - half)], "flow", "submit", (442, c[1] - 8), "start")
    canvas.arrow([(560, c[2]), (628, c[2]), (628, c[3] - half)], "flow", "if high-hazard", (636, c[2] + 46), "start")
    canvas.arrow([(504, c[2] + half), (504, c[4]), (696, c[4])], "flow", "certificates needed", (600, c[4] - 8))
    canvas.arrow([(470, c[2] + half), (470, c[5]), (696, c[5])], "notify", "asked to agree", (583, c[5] - 8))
    canvas.arrow([(684, c[3]), (840, c[3]), (840, c[2] + half)], "flow", "authorised", (762, c[3] - 8))
    canvas.arrow([(808, c[4]), (876, c[4]), (876, c[2] + half)], "flow", "in force", (842, c[4] - 8))
    canvas.arrow([(808, c[5]), (912, c[5]), (912, c[2] + half)], "flow", "agreed", (860, c[5] - 8))
    canvas.arrow([(932, c[2]), (1000, c[2]), (1000, c[6] - half)], "flow", "issued", (1006, c[3]), "start")
    canvas.arrow([(1056, c[6]), (1192, c[6])], "flow", "live · work done", (1124, c[6] - 8))
    canvas.arrow([(1248, c[6] - half), (1248, c[2]), (1316, c[2])], "flow", "handed back", (1254, c[4] + 4), "start")
    canvas.arrow([(1372, c[2] + half), (1372, c[4]), (1440, c[4])], "flow", "last link released", (1378, c[3] + 4), "start")
    canvas.arrow([(1552, c[4]), (1620, c[4]), (1620, c[5] - half)], "flow", "reinstated", (1586, c[4] - 8))

    canvas.box(200, 638, 1476, 62, "record", [
        "Issue gate: site visit · linked certificates In force · clear gas test if needed · other open permits marked · area authority agreed",
        "· high-hazard authorised · issuer isn't the performing authority · every signer authorised · checklist answered (6.1)"], title_size=13)
    canvas.legend(722, [
        [(("box", "people"), "Role (lane)"), (("box", "external"), "Outside system"), (("box", "step"), "Step"),
         (("box", "core"), "Gated step"), (("box", "record"), "Rule")],
        [(("arrow", "flow"), "Next step"), (("arrow", "notify"), "Asks or tells, in the app")],
    ])
    return canvas, "fig-1-work-order-to-close"


def figure_2():
    """An isolation certificate from draft to closed."""
    canvas = Canvas(1420, 720, "An isolation certificate, from draft to closed",
                    "Phase 1 path · one certificate covers one discipline · a second isolating authority approves (DEC-029; FR-31 to FR-36)")
    w, h, row1, row2, row3 = 166, 78, 130, 300, 450
    xs = [60, 286, 512, 738, 964, 1190]
    canvas.box(xs[0], row1, w, h, "step", ["Write scheme"], "isolating authority 1")
    canvas.box(xs[1], row1, w, h, "core", ["Approve"], "isolating authority 2")
    canvas.box(xs[2], row1, w, h, "step", ["Start isolating"], "drain, vent, purge")
    canvas.box(xs[3], row1, w, h, "step", ["Apply, verify"], "each point, by whom")
    canvas.box(xs[4], row1, w, h, "step", ["Prove"], "every point verified")
    canvas.box(xs[5], row1, w, h, "core", ["In force"], "permits can be issued")
    for index, label in enumerate(["submit", "approved", "start", "verified", "proved"]):
        left, right = xs[index] + w, xs[index + 1]
        canvas.arrow([(left, row1 + h / 2), (right, row1 + h / 2)], "flow", label, ((left + right) / 2, row1 + h / 2 - 8))

    canvas.box(xs[5], row2, w, h, "step", ["Release"], "no active link left")
    canvas.box(930, row2, 200, h, "step", ["Remove points"], "planned order, by who applied")
    canvas.box(670, row2, 200, h, "step", ["Reinstate"], "area authority accepts")
    canvas.box(470, row2, 140, h, "data", ["Closed"])
    canvas.box(60, row3, 360, 70, "data", ["Cancelled"], "no point was applied")
    centre_in_force = xs[5] + w / 2
    canvas.arrow([(centre_in_force, row1 + h), (centre_in_force, row2)], "flow", "last permit handed back", (centre_in_force - 8, row1 + h + 52), "end")
    canvas.arrow([(xs[5], row2 + h / 2), (1130, row2 + h / 2)], "flow", "release", (1160, row2 + h / 2 - 8))
    canvas.arrow([(930, row2 + h / 2), (870, row2 + h / 2)], "flow", "all off", (900, row2 + h / 2 - 8))
    canvas.arrow([(670, row2 + h / 2), (610, row2 + h / 2)], "flow", "done", (640, row2 + h / 2 - 8))
    for x in (xs[0] + w / 2, xs[1] + w / 2):
        canvas.arrow([(x, row1 + h), (x, row3)], "flow", "cancel", (x + 8, row2 + 44), "start")
    canvas.text(240, row3 - 14, "only before any point is applied", 11.5, "#2563EB", "600", "middle")

    hold_x = 930
    canvas.box(hold_x, row3 + 20, 200, 64, "record", ["On hold"], "a leak was found")
    canvas.arrow([(hold_x + 60, row2 + h), (hold_x + 60, row3 + 20)], "flow", "leak found", (hold_x + 52, row2 + h + 50), "end")
    canvas.arrow([(hold_x + 140, row3 + 20), (hold_x + 140, row2 + h)], "flow", "safe method recorded", (hold_x + 148, row2 + h + 50), "start")

    canvas.legend(580, [
        [(("box", "step"), "Step"), (("box", "core"), "Gated step"), (("box", "data"), "End status"), (("box", "record"), "Stop: no point comes off")],
        [(("arrow", "flow"), "Next step")],
    ])
    return canvas, "fig-2-isolation-certificate"


def figure_3():
    """While a permit is Live: extend, hand over, suspend, revalidate."""
    canvas = Canvas(1420, 690, "While a permit is Live: extend, hand over, suspend",
                    "Who can stop or continue the work, and what each move needs (FR-28, FR-46 to FR-50; DEC-016, DEC-023, DEC-024)")
    live = (540, 250, 220, 84)
    canvas.box(80, 250, 200, 84, "step", ["Issued"], "issuing authority")
    canvas.box(*live, "core", ["Live"], "work under way")
    canvas.box(510, 110, 280, 70, "step", ["Extend or hand over"], "same or incoming authorities sign")
    canvas.box(960, 250, 200, 84, "step", ["Suspended"], "isolations stay")
    canvas.box(1220, 250, 150, 84, "data", ["Cancelled"], "issuer + area")
    canvas.box(80, 450, 240, 70, "step", ["Hand-back pending"], "performing authority signed")
    canvas.box(860, 470, 400, 64, "record", ["Issuing and performing authorities told"], "in the app, for every move the app makes")

    canvas.arrow([(280, 292), (540, 292)], "flow", "accept, before expiry", (410, 284))
    canvas.arrow([(600, 250), (600, 180)], "flow", "before expiry", (592, 222), "end")
    canvas.arrow([(700, 180), (700, 250)], "flow", "new expiry, within the maximum", (708, 222), "start")
    canvas.arrow([(760, 272), (960, 272)], "flow", "suspend: issuer or area, reason", (860, 264))
    canvas.arrow([(760, 312), (960, 312)], "flow", "the app: expiry reached", (860, 330))
    canvas.arrow([(1000, 334), (1000, 400), (680, 400), (680, 334)], "flow", "revalidate: site check, certificates In force, future expiry", (840, 392))
    canvas.arrow([(1160, 292), (1220, 292)], "flow", "cancel", (1190, 284))
    canvas.arrow([(600, 334), (600, 485), (320, 485)], "flow", "hand back", (460, 477))
    canvas.arrow([(1100, 334), (1100, 470)], "notify", "told", (1108, 430), "start")
    canvas.box(860, 110, 500, 70, "record", ["A change to a linked isolation waits while Live:", "the issuing authority suspends first"], title_size=13)

    canvas.legend(566, [
        [(("box", "step"), "Status or step"), (("box", "core"), "Live"), (("box", "data"), "End status"), (("box", "record"), "Rule or record")],
        [(("arrow", "flow"), "Move"), (("arrow", "notify"), "Tells, in the app")],
    ])
    return canvas, "fig-3-while-live"


def figure_4():
    """Revert one step, and what it voids."""
    canvas = Canvas(1420, 560, "Revert one step",
                    "A correction by the dedicated role · signatures after the revert point are voided but kept (FR-41, FR-42; DEC-008)")
    y, h = 140, 80
    canvas.box(50, y, 170, h, "people", ["Revert role"])
    canvas.box(270, y, 200, h, "step", ["Open the record"], "permit or certificate")
    canvas.diamond(605, y + h / 2, 85, 52, "step", ["One step back", "allowed?"])
    canvas.box(740, y, 190, h, "step", ["Reason and", "signing PIN"])
    canvas.box(980, y, 190, h, "core", ["Moved back", "one step"])
    canvas.box(1220, y, 160, h, "record", ["Later", "signatures void"], "kept in the history")
    canvas.box(470, 300, 270, 70, "record", ["Refused, with the reason"], "6.4 lists every allowed step")
    canvas.box(980, 300, 190, 70, "people", ["Voided signers"], "told in the app")

    canvas.arrow([(220, y + h / 2), (270, y + h / 2)], "flow", "picks", (245, y + h / 2 - 8))
    canvas.arrow([(470, y + h / 2), (520, y + h / 2)], "flow", "asks", (495, y + h / 2 - 8))
    canvas.arrow([(690, y + h / 2), (740, y + h / 2)], "flow", "yes", (715, y + h / 2 - 8))
    canvas.arrow([(930, y + h / 2), (980, y + h / 2)], "flow", "sign", (955, y + h / 2 - 8))
    canvas.arrow([(1170, y + h / 2), (1220, y + h / 2)], "notify", "keeps", (1195, y + h / 2 - 8))
    canvas.arrow([(605, y + h / 2 + 52), (605, 300)], "back", "no: from Live, Closed, Cancelled, or less than the plant", (615, 262), "start")
    canvas.arrow([(1075, y + h), (1075, 300)], "notify", "told", (1083, 262), "start")

    canvas.legend(410, [
        [(("box", "people"), "People"), (("box", "step"), "Step"), (("box", "core"), "The move"), (("box", "record"), "Record or refusal")],
        [(("arrow", "flow"), "Next step"), (("arrow", "back"), "Refused"), (("arrow", "notify"), "Records or tells")],
    ])
    return canvas, "fig-4-revert"


# ── Wireframes ────────────────────────────────────────────────────────────────────────

INK, MID, LINE, FILL, SOFT, BLUE = "#1F2937", "#6B7280", "#9CA3AF", "#E5E7EB", "#F3F4F6", "#2563EB"


class Wire:
    """A grey wireframe: frame, top bar and left menu, then blocks placed by hand."""

    def __init__(self, title, subtitle, height=800):
        self.width, self.height = 1280, height
        self.parts = []
        self.add(f'<rect width="{self.width}" height="{self.height}" fill="#ffffff"/>')
        self.text(30, 40, title, 22, INK, "700")
        self.text(30, 64, subtitle, 14, MID)
        self.add(f'<rect x="30" y="84" width="1220" height="{height - 134}" rx="6" fill="#ffffff" stroke="{LINE}" stroke-width="1.5"/>')
        self.add(f'<rect x="30" y="84" width="1220" height="48" rx="6" fill="{FILL}"/>')
        self.text(50, 114, "Permit-to-work · Demo refinery", 15, INK, "700")
        self.rect(820, 96, 260, 24, "#ffffff")
        self.text(832, 113, "Search permits, isolations, work orders", 12, MID)
        self.text(1100, 114, "🔔 3", 15, INK)
        self.text(1150, 114, "R. Mehta ▾", 14, INK)
        self.add(f'<rect x="30" y="132" width="170" height="{height - 182}" fill="{SOFT}"/>')

    def add(self, markup):
        self.parts.append(markup)

    def text(self, x, y, value, size=14, colour=INK, weight="400", anchor="start"):
        value = value.replace("&", "&amp;")
        self.add(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{colour}" text-anchor="{anchor}">{value}</text>')

    def rect(self, x, y, w, h, fill=FILL, stroke=LINE, radius=4, dash=False):
        dashed = ' stroke-dasharray="5 4"' if dash else ""
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="{stroke}" stroke-width="1.2"{dashed}/>')

    def menu(self, items, current):
        for index, item in enumerate(items):
            y = 164 + index * 36
            if item == current:
                self.rect(38, y - 22, 154, 32, "#ffffff", LINE)
            self.text(52, y, item, 14, INK, "700" if item == current else "400")

    def button(self, x, y, label, primary=False, disabled=False, w=None):
        w = w or 24 + len(label) * 8
        fill, stroke, colour = ((BLUE, BLUE, "#ffffff") if primary else ("#ffffff", LINE, INK))
        if disabled:
            fill, stroke, colour = (FILL, LINE, MID)
        self.rect(x, y, w, 32, fill, stroke, 5)
        self.text(x + w / 2, y + 21, label, 13, colour, "700" if primary else "400", "middle")
        return w

    def chip(self, x, y, label, colour=MID):
        w = 18 + len(label) * 7.4
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="24" rx="12" fill="#ffffff" stroke="{colour}" stroke-width="1.2"/>')
        self.text(x + w / 2, y + 16, label, 12, colour, "700", "middle")
        return w

    def table(self, x, y, widths, header, rows, row_h=30):
        total = sum(widths)
        self.rect(x, y, total, row_h, FILL, LINE, 0)
        cx = x
        for width, label in zip(widths, header):
            self.text(cx + 8, y + 20, label, 12, MID, "700")
            cx += width
        for index, row in enumerate(rows):
            ry = y + row_h * (index + 1)
            self.add(f'<line x1="{x}" y1="{ry + row_h}" x2="{x + total}" y2="{ry + row_h}" stroke="{FILL}" stroke-width="1.2"/>')
            cx = x
            for width, value in zip(widths, row):
                colour, weight = INK, "400"
                if isinstance(value, tuple):
                    value, colour, weight = value
                self.text(cx + 8, ry + 20, value, 13, colour, weight)
                cx += width
        self.rect(x, y, total, row_h * (len(rows) + 1), "none", LINE, 0)

    def panel(self, x, y, w, h, title):
        self.rect(x, y, w, h, "#ffffff", LINE, 6)
        self.text(x + 14, y + 26, title, 15, INK, "700")

    def note(self, value):
        """The narrow-screen note, under the frame."""
        self.text(30, self.height - 18, value, 13, BLUE, "700")

    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.width}" height="{self.height}" '
                f'viewBox="0 0 {self.width} {self.height}" font-family="{FONT}">\n' + "\n".join(self.parts) + "\n</svg>\n")


MENU = ["My work", "Permits", "Isolations", "Work orders", "Notifications", "Setup", "Users"]


def wire_1():
    wire = Wire("Wireframe · My work", "The home screen: what is waiting for this person, at their sites · layout only, names made up", 830)
    wire.menu(MENU, "My work")
    wire.text(220, 168, "My work", 20, INK, "700")
    wire.chip(330, 151, "Site: Demo refinery")
    wire.chip(490, 151, "All my roles")
    wire.button(1090, 148, "New permit", primary=True, w=140)
    wire.panel(220, 196, 1010, 300, "Waiting for me (4)")
    wire.table(234, 236, [130, 140, 250, 130, 240, 90],
               ["Item", "Type", "Location", "Status", "What is needed from me", "Due"],
               [["PTW-0142", "Hot work ●", "Unit 2 · pump P-201", "Prepared", "Agree to the work", "14:00"],
                ["PTW-0139", "Breaking cont. ●", "Unit 2 · line 6\"-HC-114", "Authorised", "Issue: 2 checks open", "15:30"],
                ["ISO-0031", "Process", "Unit 2 · pump P-201", "Isolating", "Verify point 4", "today"],
                ["PTW-0131", "Cold work", "Tank farm · TK-07", "Hand-back pending", "Accept the hand-back", "today"],
                [("● high-hazard", MID, "400"), "", "", "", "", ""]])
    wire.panel(220, 514, 600, 250, "My open permits")
    wire.table(234, 554, [120, 160, 160, 130], ["Permit", "Status", "Expires", "Linked"],
               [["PTW-0128", "Live", ("in 45 min ⚠", "#B45309", "700"), "ISO-0027"],
                ["PTW-0125", "Suspended", "—", "ISO-0024"],
                ["PTW-0120", "Live", "18:00", "none"]])
    wire.button(234, 706, "Extend PTW-0128", w=160)
    wire.panel(840, 514, 390, 250, "Notifications")
    for index, (line_1, line_2) in enumerate([("PTW-0139 authorised", "by L. Novak · 10 min ago"),
                                              ("ISO-0031 approved", "by K. Laine · 25 min ago"),
                                              ("PTW-0128 expires in 1 h", "reminder · 1 h ago")]):
        wire.text(856, 568 + index * 58, line_1, 14, INK, "700")
        wire.text(856, 588 + index * 58, line_2, 12, MID)
    wire.note("Narrow screen: the menu folds into a button; the panels stack; each table row becomes a card.")
    return wire, "wire-1-my-work"


def wire_2():
    wire = Wire("Wireframe · Permit", "One page per permit: everything on it, and the next step for this person · layout only, names made up", 860)
    wire.menu(MENU, "Permits")
    wire.text(220, 170, "PTW-0142 · Hot work", 22, INK, "700")
    x = 470
    x += wire.chip(x, 152, "Prepared", BLUE) + 8
    x += wire.chip(x, 152, "High-hazard", "#B91C1C") + 8
    wire.chip(x, 152, "Work order 40017318")
    steps = ["Draft", "Submitted", "Prepared", "Authorised", "Issued", "Live", "Handed back", "Closed"]
    for index, step in enumerate(steps):
        sx = 220 + index * 126
        done = index <= 2
        wire.add(f'<circle cx="{sx + 10}" cy="204" r="8" fill="{BLUE if done else "#ffffff"}" stroke="{BLUE if done else LINE}" stroke-width="1.5"/>')
        if index < len(steps) - 1:
            wire.add(f'<line x1="{sx + 20}" y1="204" x2="{sx + 124}" y2="204" stroke="{BLUE if index < 2 else LINE}" stroke-width="1.5"/>')
        wire.text(sx, 230, step, 12, INK if done else MID, "700" if index == 2 else "400")
    sections = [("Job", "Weld repair on the P-201 suction spool · Unit 2 · window 19 Dec 08:00–16:00"),
                ("People", "Originator T. Brandt · Issuer R. Mehta · Performer J. Okafor · Area M. Chen · 3 permit users"),
                ("Risk assessment", "4 hazards · highest remaining: 6 Medium (ALARP note given)"),
                ("Checklist", "19 of 19 answered · 1 No, with a note"),
                ("Isolations", "ISO-0031 Process isolation certificate · Isolating, 3 of 4 points verified (needs In force before issue)"),
                ("Other permits here", "PTW-0139, PTW-0145, PTW-0128 and PTW-0125, all in Unit 2: to be marked at issue"),
                ("History", "11 entries · who, when, why")]
    for index, (name, summary) in enumerate(sections):
        y = 252 + index * 74
        wire.rect(220, y, 690, 64, "#ffffff", LINE, 6)
        wire.text(236, y + 26, name + "  ▸", 15, INK, "700")
        wire.text(236, y + 49, summary, 13, MID)
    wire.panel(930, 252, 300, 220, "Your next step")
    wire.text(944, 304, "You are the area authority", 13, MID)
    wire.button(944, 320, "Agree to the work", primary=True, w=272)
    wire.button(944, 362, "Ask a question", w=272)
    wire.text(944, 424, "Agreeing asks for your signing PIN.", 12, MID)
    wire.panel(930, 490, 300, 240, "Issue gate · 7 of 10")
    for index, (mark, line) in enumerate([("✓", "Site visit recorded"), ("✗", "Isolations In force"), ("✗", "Clear gas test"),
                                          ("✗", "Area authority agreed"), ("✓", "Checklist answered")]):
        wire.text(946, 542 + index * 34, mark, 15, "#15803D" if mark == "✓" else "#B91C1C", "700")
        wire.text(970, 542 + index * 34, line, 13, INK)
    wire.text(946, 712, "Open the issue step for all ten checks", 12, BLUE, "700")
    wire.note("Narrow screen: the right-hand panels move above the sections; sections stay folded until opened.")
    return wire, "wire-2-permit"


def wire_3():
    wire = Wire("Wireframe · Issue step", "The issuing authority sees every check, records the gas test and marks other permits · layout only, names made up", 870)
    wire.menu(MENU, "Permits")
    wire.text(220, 170, "Issue PTW-0139 · Breaking containment", 22, INK, "700")
    wire.panel(220, 190, 500, 430, "Issue gate")
    checks = [("✓", "1 Site visit recorded", ""), ("✓", "2 Linked isolations In force", "ISO-0029 In force"),
              ("✗", "3 Clear gas test", "needed for this type · none in the last 2 h"),
              ("✗", "4 Other open permits marked", "1 of 4 marked"), ("✓", "5 Area authority agreed", "M. Chen, 09:12"),
              ("✓", "6 High-hazard: authorised", "L. Novak, 09:40"), ("✓", "7 Issuer isn't the performer", ""),
              ("✓", "8 Every signer authorised", ""), ("✓", "9 Issuer limit", "none set in phase 1"),
              ("✓", "10 Checklist answered", "1 No, with a note")]
    for index, (mark, line, detail) in enumerate(checks):
        y = 242 + index * 37
        wire.text(236, y, mark, 15, "#15803D" if mark == "✓" else "#B91C1C", "700")
        wire.text(260, y, line, 13, INK, "700" if mark == "✗" else "400")
        wire.text(706, y, detail, 12, MID, "400", "end")
    wire.panel(740, 190, 490, 190, "Gas test (check 3)")
    wire.text(756, 240, "Time", 12, MID)
    wire.rect(756, 248, 140, 30, "#ffffff")
    wire.text(766, 268, "10:05", 13)
    wire.text(912, 240, "Result", 12, MID)
    wire.rect(912, 248, 150, 30, "#ffffff")
    wire.text(922, 268, "Clear ▾", 13)
    wire.text(1078, 240, "Tested by", 12, MID)
    wire.rect(1078, 248, 136, 30, "#ffffff")
    wire.text(1088, 268, "R. Mehta ▾", 13)
    wire.button(756, 296, "Record the test", w=150)
    wire.text(756, 360, "Valid for 2 h for this permit type (set in setup).", 12, MID)
    wire.panel(740, 396, 490, 224, "Other open permits in Unit 2 (check 4)")
    wire.table(756, 432, [110, 120, 236], ["Permit", "Status", "Mark"],
               [["PTW-0142", "Prepared", "○ No clash   ● Cross-referenced"],
                ["PTW-0145", "Submitted", "○ No clash   ○ Cross-referenced"],
                ["PTW-0128", "Live", "○ No clash   ○ Cross-referenced"],
                ["PTW-0125", "Suspended", "○ No clash   ○ Cross-referenced"]])
    wire.text(756, 604, "Note on PTW-0142: no hot work on P-201 until this line is closed.", 12, MID)
    wire.panel(220, 640, 1010, 150, "Sign and issue")
    wire.text(236, 690, "Expiry", 12, MID)
    wire.rect(236, 698, 200, 30, "#ffffff")
    wire.text(246, 718, "19 Dec 16:00", 13)
    wire.text(456, 690, "Signing PIN", 12, MID)
    wire.rect(456, 698, 220, 30, "#ffffff")
    wire.text(466, 718, "••••••", 13)
    wire.button(700, 697, "Issue", primary=True, disabled=True, w=120)
    wire.button(836, 697, "Cancel", w=100)
    wire.text(700, 756, "Issue stays off until all ten checks pass. Each ✗ says what is missing.", 12, MID)
    wire.note("Narrow screen: the three panels stack in the order checks, gas test, other permits; Issue stays at the bottom.")
    return wire, "wire-3-issue"


def wire_4():
    wire = Wire("Wireframe · Isolation certificate", "One page per isolation certificate: its isolation points, who did what, and the permits that hold it · layout only, names made up", 820)
    wire.menu(MENU, "Isolations")
    wire.text(220, 170, "ISO-0031 · Process isolation certificate", 22, INK, "700")
    x = 650
    x += wire.chip(x, 152, "Isolating", BLUE) + 8
    wire.chip(x, 152, "Unit 2 · pump P-201")
    wire.text(220, 204, "Written by S. Adeyemi · Approved by K. Laine (a second isolating authority) · removal plan: reverse order", 13, MID)
    wire.panel(220, 220, 1010, 300, "Isolation points (3 of 4 verified)")
    wire.table(234, 260, [40, 170, 170, 170, 120, 160, 150],
               ["#", "Point", "Equipment", "Method", "Status", "Applied · lock no.", "Verified by"],
               [["1", "P-201-SV", "P-201 · suction valve", "Valve, locked shut", ("Verified", "#15803D", "700"), "S. Adeyemi · L-118", "K. Laine"],
                ["2", "P-201-DV", "P-201 · discharge valve", "Valve, locked shut", ("Verified", "#15803D", "700"), "S. Adeyemi · L-119", "K. Laine"],
                ["3", "P-201-DR", "P-201 · casing drain", "Open to closed drain", ("Verified", "#15803D", "700"), "S. Adeyemi · L-120", "K. Laine"],
                ["4", "P-201-VT", "P-201 · casing vent", "Open to flare, locked", ("Applied", "#B45309", "700"), "J. Park · L-121", "—"]])
    wire.button(234, 440, "Verify point 4", w=150)
    wire.button(398, 440, "Prove: all verified", disabled=True, w=180)
    wire.text(592, 461, "Prove stays off until every point is verified.", 12, MID)
    wire.panel(220, 538, 500, 200, "Permits that hold it")
    wire.table(234, 574, [110, 130, 120, 110], ["Permit", "Status", "Link", "Since"],
               [["PTW-0142", "Prepared", ("active", "#15803D", "700"), "09:30"],
                ["PTW-0145", "Submitted", ("active", "#15803D", "700"), "10:02"]])
    wire.text(234, 690, "Release needs no active link (every permit handed back).", 12, MID)
    wire.panel(740, 538, 490, 200, "Your next step")
    wire.text(756, 586, "You are an isolating authority for process", 13, MID)
    wire.button(756, 602, "Verify point 4", primary=True, w=458)
    wire.button(756, 644, "Release", disabled=True, w=458)
    wire.text(756, 706, "Removing points asks for your signing PIN; the planned order is kept.", 12, MID)
    wire.note("Narrow screen: the points table scrolls sideways inside its box; the panels stack.")
    return wire, "wire-4-certificate"


# ── Output ────────────────────────────────────────────────────────────────────────────


def save(drawing, name):
    svg_path = os.path.join(OUT, name + ".svg")
    with open(svg_path, "w") as handle:
        handle.write(drawing.svg())
    png_path = svg_path[:-4] + ".png"
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2",
                    f"--window-size={drawing.width},{drawing.height}", f"--screenshot={png_path}", "file://" + svg_path],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(png_path, drawing.width, drawing.height)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for make in (figure_1, figure_2, figure_3, figure_4, wire_1, wire_2, wire_3, wire_4):
        save(*make())
