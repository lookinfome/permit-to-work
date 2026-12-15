"""Discovery diagrams for the permit-to-work app.

Rebuild from the repository root:
    python3 docs/discovery/diagrams/build.py

Uses tools/diagrams.py for the canvas, colours and legend. PNGs need Google Chrome. Writes an SVG and a 2x PNG
for each diagram next to this file. States and rules are our design, derived from the public
sources in ../../resources/sources.md (S-numbers).
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from diagrams import ARROW, Canvas  # noqa: E402


class B:
    """A placed block: edges and centre."""
    def __init__(self, x, y, w, h):
        self.l, self.t, self.r, self.b = x, y, x + w, y + h
        self.cx, self.cy = x + w / 2, y + h / 2


def box(c, x, y, w, h, kind, lines, sub=None, size=15):
    c.box(x, y, w, h, kind, lines, sub, size)
    return B(x, y, w, h)


def diamond(c, cx, cy, hw, hh, kind, lines):
    c.diamond(cx, cy, hw, hh, kind, lines)
    block = B(cx - hw, cy - hh, 2 * hw, 2 * hh)
    return block


def label2(c, x, y, first, second, meaning, anchor="start"):
    """A two-line arrow label."""
    colour = ARROW[meaning][0]
    c.text(x, y, first, 11.5, colour, "600", anchor)
    c.text(x, y + 14, second, 11.5, colour, "600", anchor)


def h(c, a, b, meaning, label, dy=0, below=False):
    """Straight horizontal arrow from block a to block b."""
    y = a.cy + dy
    pts = [(a.r, y), (b.l, y)] if a.r <= b.l else [(a.l, y), (b.r, y)]
    mid = (pts[0][0] + pts[1][0]) / 2
    c.arrow(pts, meaning, label, (mid, y + 17 if below else y - 7))


def v(c, a, b, meaning, label, x=None, side="right", label_y=None):
    """Straight vertical arrow from block a to block b."""
    x = a.cx if x is None else x
    pts = [(x, a.b), (x, b.t)] if a.b <= b.t else [(x, a.t), (x, b.b)]
    y = label_y if label_y is not None else (pts[0][1] + pts[1][1]) / 2 + 4
    if side == "right":
        c.arrow(pts, meaning, label, (x + 7, y), anchor="start")
    else:
        c.arrow(pts, meaning, label, (x - 7, y), anchor="end")


def save(c, name):
    path = c.save(HERE, name)
    c.to_png(os.path.abspath(path))
    print(name)


# 01 · What must be set up before go-live -------------------------------------------------
def readiness():
    c = Canvas(1600, 1010, "Setup · what makes the app ready to use",
               "Master data set up before go-live, and what the app uses each one for")
    core = box(c, 600, 380, 400, 180, "core", ["Permit-to-work app"], "ready when all setup is in place", 20)

    top = [
        box(c, 455, 130, 210, 80, "data", ["Permit types"], "cold, hot, containment, electrical"),
        box(c, 695, 130, 210, 80, "data", ["Checklists"], "Yes / No / NA, per type"),
        box(c, 935, 130, 210, 80, "data", ["Disciplines"], "trades and isolation types"),
    ]
    c.arrow([(560, 210), (560, 300), (660, 300), (660, 380)], "data", "kind of work", (610, 292))
    c.arrow([(800, 210), (800, 380)], "data", "questions to answer", (808, 255), anchor="start")
    c.arrow([(1040, 210), (1040, 300), (940, 300), (940, 380)], "data", "who isolates what", (1048, 255), anchor="start")

    left = [
        box(c, 40, 280, 280, 80, "data", ["Users and roles"], "8 HSG250 roles, per site"),
        box(c, 40, 430, 280, 80, "data", ["Authorisations"], "role, scope, valid until"),
        box(c, 40, 580, 280, 80, "data", ["Sites and areas"], "each with an area authority"),
    ]
    c.arrow([(320, 320), (460, 320), (460, 410), (600, 410)], "data", "who may sign what", (390, 312))
    c.arrow([(320, 470), (600, 470)], "data", "who is authorised", (460, 462))
    c.arrow([(320, 620), (460, 620), (460, 530), (600, 530)], "data", "where work happens", (390, 612))

    right = [
        box(c, 1280, 280, 280, 80, "data", ["Functional locations", "and equipment"], None, 15),
        box(c, 1280, 430, 280, 80, "data", ["Hazards and controls"], "controls ranked by hierarchy"),
        box(c, 1280, 580, 280, 80, "data", ["Isolation methods"], "positive, proved, non-proved"),
    ]
    c.arrow([(1280, 320), (1140, 320), (1140, 410), (1000, 410)], "data", "what is worked on", (1210, 312))
    c.arrow([(1280, 470), (1000, 470)], "data", "risk assessment", (1140, 462))
    c.arrow([(1280, 620), (1140, 620), (1140, 530), (1000, 530)], "data", "how to isolate", (1210, 612))

    bottom = [
        box(c, 455, 730, 210, 80, "data", ["Reason lists"], "suspend, revert, scratch"),
        box(c, 695, 730, 210, 80, "data", ["Notification rules"], "change → roles told"),
        box(c, 935, 730, 210, 80, "external", ["Work orders"], "synced from the source"),
    ]
    c.arrow([(560, 730), (560, 645), (660, 645), (660, 560)], "data", "why it moved", (610, 637))
    c.arrow([(800, 730), (800, 560)], "data", "who is told", (808, 690), anchor="start")
    c.arrow([(1040, 730), (1040, 645), (940, 645), (940, 560)], "data", "planned work", (990, 637))

    c.legend(860, [
        [(("box", "core"), "The system we build"), (("box", "data"), "Setup (master) data"),
         (("box", "external"), "From an outside system")],
        [(("arrow", "data"), "Provides data the app uses")],
    ])
    save(c, "01-setup-readiness")


# 02 · System context -----------------------------------------------------------------------
def context():
    c = Canvas(1600, 960, "Context · who and what the app talks to",
               "People by HSG250 role on the left; outside systems on the right (future ones marked)")
    core = box(c, 640, 150, 320, 560, "core", ["Permit-to-work", "app"], "the system we build", 20)

    people = [
        (["Originator"], "planner or supervisor", "requests work"),
        (["Issuing and", "area authorities"], "and the permit authoriser", "prepares, authorises, issues"),
        (["Performing authority"], "permit users named on the permit", "accepts, works, hands back"),
        (["Isolating authority"], "site checker joins later", "plans and applies isolations"),
        (["Administrator"], "sets up master data", "maintains setup data"),
    ]
    for index, (lines, sub, label) in enumerate(people):
        y = 150 + index * 120
        person = box(c, 60, y, 300, 80, "people", lines, sub)
        c.arrow([(360, person.cy), (640, person.cy)], "flow", label, (500, person.cy - 7))

    source = box(c, 1240, 150, 300, 80, "external", ["Work order source"], "mock maintenance system")
    c.arrow([(1240, source.cy - 12), (960, source.cy - 12)], "flow", "work orders: load, events", (1100, source.cy - 19))
    c.arrow([(960, source.cy + 12), (1240, source.cy + 12)], "flow", "daily check", (1100, source.cy + 29))

    identity = box(c, 1240, 270, 300, 80, "external", ["Identity provider"], "sign-in and signatures")
    c.arrow([(960, identity.cy), (1240, identity.cy)], "flow", "signs in, re-checks password", (1100, identity.cy - 7))

    email = box(c, 1240, 390, 300, 80, "external", ["Email service"], "later slice")
    c.arrow([(960, email.cy), (1240, email.cy)], "notify", "notifications", (1100, email.cy - 7))

    training = box(c, 1240, 510, 300, 80, "external", ["Training records"], "future")
    c.arrow([(1240, training.cy), (960, training.cy)], "flow", "competence, expiry", (1100, training.cy - 7))

    planning = box(c, 1240, 630, 300, 80, "external", ["Planning and scheduling"], "future")
    c.arrow([(960, planning.cy), (1240, planning.cy)], "flow", "permit status", (1100, planning.cy - 7))

    c.legend(790, [
        [(("box", "people"), "People who use it"), (("box", "core"), "The system we build"),
         (("box", "external"), "Outside system")],
        [(("arrow", "flow"), "Request or data flow"), (("arrow", "notify"), "Notification")],
    ])
    save(c, "02-system-context")


# 03 · Where a permit sits in work planning ---------------------------------------------------
def planning():
    c = Canvas(1760, 800, "Planning · where a permit sits",
               "From work request to work under a permit · after HSG250 §52–56, redrawn in our own words")
    y, hgt = 210, 100
    request = box(c, 60, y, 150, hgt, "external", ["Work request", "or work order"])
    define = box(c, 270, y, 150, hgt, "step", ["Define the", "task"], "scope, competence")
    categorise = box(c, 480, y, 150, hgt, "step", ["Categorise", "the task"], "what assessment")
    needs = diamond(c, 770, 260, 80, 60, "step", ["Needs a", "permit?"])
    assess = box(c, 910, y, 150, hgt, "step", ["Task risk", "assessment"], "new, or review old")
    safe = diamond(c, 1200, 260, 80, 60, "step", ["Safe to", "proceed?"])
    prepare = box(c, 1340, y, 150, hgt, "step", ["Prepare the", "permit"], "controls, isolations")
    work = box(c, 1550, y, 150, hgt, "build", ["Issue, accept,", "do the work"])

    h(c, request, define, "flow", "requested")
    h(c, define, categorise, "flow", "defined")
    c.arrow([(630, 260), (690, 260)], "flow", "category", (660, 253))
    c.arrow([(850, 260), (910, 260)], "flow", "yes", (880, 253))
    c.arrow([(1060, 260), (1120, 260)], "flow", "assessed", (1090, 253))
    c.arrow([(1280, 260), (1340, 260)], "flow", "yes", (1310, 253))
    h(c, prepare, work, "flow", "ready")

    routine = box(c, 695, 425, 150, 90, "build", ["Routine", "procedure"], "no permit needed")
    c.arrow([(770, 320), (770, 425)], "flow", "no", (778, 378), anchor="start")
    stop = box(c, 1125, 425, 150, 90, "step", ["Stop, or", "redefine"], "risk not acceptable")
    c.arrow([(1200, 320), (1200, 425)], "flow", "no", (1208, 378), anchor="start")
    c.arrow([(1200, 515), (1200, 560), (345, 560), (345, 310)], "back", "redefine the task and assess again", (770, 552))

    c.legend(630, [
        [(("box", "external"), "From the source system"), (("box", "step"), "Step"),
         (("diamond", "step"), "Decision"), (("box", "build"), "End of this flow")],
        [(("arrow", "flow"), "Next step"), (("arrow", "back"), "Goes back")],
    ])
    save(c, "03-work-planning")


# 04 · Permit lifecycle -----------------------------------------------------------------------
def permit_lifecycle():
    c = Canvas(1660, 1070, "Permit lifecycle · statuses and moves",
               "Our design, from HSG250 Fig 1 and §19–26 · each block shows who acts next")
    y, hgt = 280, 100
    draft = box(c, 60, y, 160, hgt, "step", ["Draft"], "originator")
    submitted = box(c, 290, y, 160, hgt, "step", ["Submitted"], "issuing authority")
    prepared = box(c, 520, y, 160, hgt, "step", ["Prepared"], "authoriser or issuer")
    authorised = box(c, 750, y, 160, hgt, "step", ["Authorised*"], "issuing authority")
    issued = box(c, 980, y, 160, hgt, "step", ["Issued"], "performing authority")
    live = box(c, 1210, y, 160, hgt, "step", ["Live"], "performing authority")
    suspended = box(c, 1440, y, 160, hgt, "step", ["Suspended"], "issuing authority")

    rejected = box(c, 290, 130, 850, 60, "build", ["Rejected or withdrawn · stopped before work starts"], None, 15)
    for block, word in ((submitted, "reject"), (prepared, "reject"), (authorised, "reject"), (issued, "withdraw")):
        c.arrow([(block.cx, block.t), (block.cx, rejected.b)], "flow", word, (block.cx + 7, 240), anchor="start")

    h(c, draft, submitted, "flow", "submit", -14)
    h(c, submitted, prepared, "flow", "prepare", -14)
    h(c, prepared, authorised, "flow", "authorise*", -14)
    h(c, authorised, issued, "flow", "issue", -14)
    h(c, issued, live, "flow", "accept", -14)
    h(c, live, suspended, "flow", "suspend", -14)
    h(c, submitted, draft, "back", "return", 14, below=True)
    h(c, prepared, submitted, "back", "return", 14, below=True)
    h(c, authorised, prepared, "back", "return", 14, below=True)
    h(c, issued, authorised, "back", "return", 14, below=True)
    h(c, suspended, live, "flow", "revalidate", 14, below=True)

    c.arrow([(640, 380), (640, 440), (1020, 440), (1020, 380)], "flow", "issue (not high-hazard)", (830, 432))
    c.arrow([(1250, 280), (1250, 240), (1330, 240), (1330, 280)], "flow", "extend, hand over shift", (1290, 232))

    yd, hd = 560, 100
    pending = box(c, 1210, yd, 160, hd, "step", ["Hand-back", "pending"], "issuing authority")
    handed = box(c, 980, yd, 160, hd, "step", ["Handed back"], "area authority")
    closed = box(c, 750, yd, 160, hd, "build", ["Closed"], "plant returned")
    cancelled = box(c, 1440, yd, 160, hd, "build", ["Cancelled"], "plant made safe")

    v(c, live, pending, "flow", "hand back", x=1270, side="left")
    v(c, pending, live, "back", "refuse", x=1310, side="right")
    h(c, pending, handed, "flow", "accept", -14)
    h(c, handed, pending, "back", "return", 14, below=True)
    h(c, handed, closed, "flow", "close")
    v(c, suspended, cancelled, "flow", "cancel", x=1520, side="right")

    box(c, 60, 720, 1540, 130, "record", [
        "The issue gate · all ten must hold",
        "1 site visit recorded · 2 linked isolations in force · 3 clear gas test in date, if the type needs one · 4 other open permits at the location marked",
        "5 area authority agrees · 6 high-hazard work authorised · 7 issuer is not the performing authority",
        "8 every signer's authorisation is valid · 9 issuer under the permit limit (none in phase 1) · 10 every checklist question answered"], None, 13)
    c.text(60, 878, "* Authorised only for high-hazard work (HSG250 §26); other permits return from Issued straight to Prepared.  "
           "Red: a revert by the dedicated role, with signature and reason; never from Live, Closed or Cancelled.",
           12, "#374151")
    c.text(60, 898, "Every move notifies the roles on the permit.", 12, "#374151")
    c.legend(920, [
        [(("box", "step"), "Status"), (("box", "build"), "End status"), (("box", "record"), "Rule note")],
        [(("arrow", "flow"), "Next step"), (("arrow", "back"), "Goes back (revert)")],
    ])
    save(c, "04-permit-lifecycle")


# 05 · Isolation certificate lifecycle --------------------------------------------------------
def isolation_lifecycle():
    c = Canvas(1680, 960, "Isolation certificate lifecycle · statuses and moves",
               "Our design, from HSG253 Fig 3, §75–86, §184–188, §203–204 and OSHA 1910.147(d)–(f)")
    y, hgt = 290, 100
    draft = box(c, 60, y, 170, hgt, "step", ["Draft"], "scheme and points")
    approved = box(c, 290, y, 170, hgt, "step", ["Approved"], "isolating authority")
    isolating = box(c, 520, y, 170, hgt, "step", ["Isolating"], "apply, drain, vent")
    in_force = box(c, 750, y, 170, hgt, "step", ["In force"], "proved, protecting")
    deisolating = box(c, 980, y, 170, hgt, "step", ["De-isolating"], "remove in sequence")
    reinstated = box(c, 1210, y, 170, hgt, "step", ["Reinstated"], "area authority")
    closed = box(c, 1440, y, 170, hgt, "build", ["Closed"], "record complete")

    h(c, draft, approved, "flow", "approve", -14)
    h(c, approved, isolating, "flow", "start", -14)
    h(c, isolating, in_force, "flow", "prove", -14)
    h(c, in_force, deisolating, "flow", "release", -14)
    h(c, deisolating, reinstated, "flow", "reinstate", -14)
    h(c, reinstated, closed, "flow", "close", -14)
    h(c, approved, draft, "back", "rework", 14, below=True)
    h(c, isolating, approved, "back", "undo", 14, below=True)
    h(c, in_force, isolating, "back", "re-prove", 14, below=True)

    test = box(c, 750, 130, 170, 70, "step", ["Sanction to test"], "temporary removal")
    v(c, in_force, test, "flow", "test", x=810, side="left", label_y=250)
    v(c, test, in_force, "flow", "re-isolate", x=860, side="right", label_y=250)

    cancelled = box(c, 60, 520, 400, 80, "build", ["Cancelled"], "only before any point is applied")
    v(c, draft, cancelled, "flow", "cancel", side="right")
    v(c, approved, cancelled, "flow", "cancel", side="right")
    long_term = box(c, 750, 520, 170, 80, "step", ["Long-term"], "on the register")
    v(c, in_force, long_term, "flow", "keep", x=810, side="left")
    v(c, long_term, in_force, "flow", "back in use", x=860, side="right")
    c.arrow([(920, 560), (1065, 560), (1065, 390)], "flow", "release", (990, 552))

    hold = box(c, 980, 130, 170, 70, "record", ["On hold"], "flag · leak found")
    v(c, deisolating, hold, "flow", "hold", x=1040, side="left", label_y=250)
    v(c, hold, deisolating, "flow", "clear hold", x=1090, side="right", label_y=250)

    box(c, 60, 650, 1550, 130, "record", [
        "Release needs every linked permit handed back or cancelled · test needs every linked live permit suspended first",
        "In force needs every isolation point applied, locked or tagged, and verified · reinstated needs every point removed",
        "Re-prove suspends every linked live permit first · long-term isolations are reviewed on a schedule",
        "On hold: the certificate stays De-isolating, and no point comes off until a safe removal method is recorded"], None, 13)
    c.legend(820, [
        [(("box", "step"), "Status"), (("box", "build"), "End status"), (("box", "record"), "Rule note or flag")],
        [(("arrow", "flow"), "Next step"), (("arrow", "back"), "Goes back (revert)")],
    ])
    save(c, "05-isolation-lifecycle")


# 06 · How permits and isolations relate (data) -----------------------------------------------
def relations():
    c = Canvas(1700, 980, "Data · how permits and isolations relate",
               "Main records and their links · read an arrow as \"one permit → many links\"")
    permit_type = box(c, 380, 210, 200, 80, "data", ["Permit type"], "colour, checklists, high-hazard")
    template = box(c, 720, 210, 240, 80, "data", ["Checklist template"], "questions, Yes / No / NA")
    discipline = box(c, 1060, 210, 240, 80, "data", ["Discipline"], "mechanical, electrical, process")
    area = box(c, 1400, 210, 240, 80, "data", ["Area and site"], "area authority")

    work_order = box(c, 60, 420, 220, 100, "external", ["Work order"], "read-only copy")
    permit = box(c, 380, 420, 240, 100, "core", ["Permit"], "a work item")
    link = box(c, 720, 420, 240, 100, "step", ["Permit–isolation", "link"], "active or released")
    certificate = box(c, 1060, 420, 240, 100, "core", ["Isolation", "certificate"], "a work item")
    floc = box(c, 1400, 420, 240, 100, "data", ["Functional", "location"], "a tree")

    risk = box(c, 60, 680, 220, 80, "step", ["Risk assessment"], "hazard → controls")
    answers = box(c, 380, 680, 240, 80, "step", ["Checklist answers"], "one per question")
    history = box(c, 720, 680, 240, 80, "record", ["Signatures, history"], "who, when, why")
    point = box(c, 1060, 680, 240, 80, "step", ["Isolation point"], "lock or tag number")
    equipment = box(c, 1400, 680, 240, 80, "data", ["Equipment"], "valve, breaker, pump")

    h(c, work_order, permit, "relation", "1 → many")
    v(c, permit, permit_type, "relation", "many → 1", x=500)
    h(c, permit_type, template, "relation", "1 → many")
    h(c, permit, link, "relation", "1 → many")
    h(c, certificate, link, "relation", "1 → many")
    v(c, certificate, discipline, "relation", "many → 1")
    v(c, certificate, point, "relation", "1 → many")
    h(c, point, equipment, "relation", "many → 1")
    v(c, equipment, floc, "relation", "many → 1", x=1520)
    v(c, floc, area, "relation", "many → 1", x=1520)
    c.arrow([(600, 420), (600, 150), (1580, 150), (1580, 210)], "relation", "many → 1 · job location", (1090, 142))
    c.arrow([(420, 520), (420, 600), (170, 600), (170, 680)], "relation", "1 → many", (295, 592))
    v(c, permit, answers, "relation", "1 → many", x=500)
    c.arrow([(580, 520), (580, 600), (800, 600), (800, 680)], "relation", "1 → many", (690, 592))
    c.arrow([(1120, 520), (1120, 600), (880, 600), (880, 680)], "relation", "1 → many", (1000, 592))

    c.legend(820, [
        [(("box", "core"), "Work item"), (("box", "step"), "Belongs to a work item"), (("box", "data"), "Setup data"),
         (("box", "external"), "From the source system"), (("box", "record"), "Signatures and history")],
        [(("arrow", "relation"), "Relationship: one → many, or many → one")],
    ])
    save(c, "06-data-relations")


# 07 · Gates between a permit and its isolation -------------------------------------------------
def gates():
    c = Canvas(1880, 960, "Gates · how a permit and its isolation hold each other",
               "One permit and one certificate along time · dark arrows: a move that waits for the other side")

    def col(index):
        return 170 + (index - 1) * 215

    c.text(40, 240, "Permit", 15, "#111827", "700")
    c.text(40, 560, "Isolation", 15, "#111827", "700")
    c.text(40, 578, "certificate", 15, "#111827", "700")
    py, cy_, hgt, w = 200, 520, 90, 140
    prepared = box(c, col(1), py, w, hgt, "step", ["Prepared"])
    issued = box(c, col(3), py, w, hgt, "step", ["Issued"])
    live = box(c, col(4), py, w, hgt, "step", ["Live"])
    pending = box(c, col(5), py, w, hgt, "step", ["Hand-back", "pending"])
    handed = box(c, col(6), py, w, hgt, "step", ["Handed back"])
    closed = box(c, col(8), py, w, hgt, "build", ["Closed"])
    h(c, prepared, issued, "flow", "issue")
    h(c, issued, live, "flow", "accept")
    h(c, live, pending, "flow", "hand back")
    h(c, pending, handed, "flow", "accept")
    h(c, handed, closed, "flow", "close")

    approved = box(c, col(1), cy_, w, hgt, "step", ["Approved"])
    isolating = box(c, col(2), cy_, w, hgt, "step", ["Isolating"])
    in_force = box(c, col(3), cy_, col(6) + w - col(3), hgt, "step", ["In force"], "protects the permit the whole time")
    deisolating = box(c, col(7), cy_, w, hgt, "step", ["De-isolating"])
    reinstated = box(c, col(8), cy_, w, hgt, "step", ["Reinstated"])
    h(c, approved, isolating, "flow", "start")
    h(c, isolating, in_force, "flow", "prove")
    h(c, in_force, deisolating, "flow", "release")
    h(c, deisolating, reinstated, "flow", "reinstate")

    gx = issued.cx
    c.arrow([(gx, in_force.t), (gx, issued.b)], "depends", "issue needs every linked certificate in force", (gx + 8, 420), anchor="start")
    x6, x7 = handed.cx, deisolating.cx
    c.arrow([(x6, handed.b), (x6, 380), (x7, 380), (x7, deisolating.t)], "depends")
    label2(c, x7 + 8, 440, "release needs every", "linked permit handed back", "depends")
    x8 = closed.cx
    c.arrow([(x8, reinstated.t), (x8, closed.b)], "depends")
    label2(c, x8 - 8, 320, "close needs isolations removed,", "or held by another permit", "depends", anchor="end")

    box(c, 60, 670, 1755, 90, "record", [
        "While in force: a test, re-prove or scheme change waits until every linked live permit is suspended · issued permits go back automatically",
        "One certificate can protect many permits, and one permit can need many certificates (one per discipline)"], None, 13)
    c.legend(800, [
        [(("box", "step"), "Status"), (("box", "build"), "End status"), (("box", "record"), "Rule note")],
        [(("arrow", "flow"), "Next step"), (("arrow", "depends"), "Waits for the other side")],
    ])
    save(c, "07-permit-isolation-gates")


# 08 · Two permits share one isolation ----------------------------------------------------------
def shared():
    c = Canvas(1780, 900, "Shared isolation · two permits, one certificate",
               "Permit A finishes first; certificate C stays in force until permit B is done too")

    def col(index):
        return 270 + (index - 1) * 190

    w, hgt = 120, 64
    lanes = [("Permit A", "replace pump seal", 200), ("Permit B", "repair valve actuator", 360),
             ("Certificate C", "common isolation", 520)]
    for title, sub, centre in lanes:
        c.text(40, centre - 4, title, 15, "#111827", "700")
        c.text(40, centre + 14, sub, 12, "#374151")
    a_live = box(c, col(2), 168, col(3) + w - col(2), hgt, "step", ["Live"])
    a_handed = box(c, col(4), 168, w, hgt, "step", ["Handed back"], None, 14)
    a_closed = box(c, col(5), 168, w, hgt, "build", ["Closed"], "C kept for B")
    h(c, a_live, a_handed, "flow", "hand back")
    h(c, a_handed, a_closed, "flow", "close")

    b_live = box(c, col(2), 328, col(5) + w - col(2), hgt, "step", ["Live"])
    b_handed = box(c, col(6), 328, w, hgt, "step", ["Handed back"], None, 14)
    b_closed = box(c, col(8), 328, w, hgt, "build", ["Closed"])
    h(c, b_live, b_handed, "flow", "hand back")
    h(c, b_handed, b_closed, "flow", "close")

    c_force = box(c, col(1), 488, col(6) + w - col(1), hgt, "step", ["In force"], "held by A and B, then by B only")
    c_deiso = box(c, col(7), 488, w, hgt, "step", ["De-isolating"], None, 14)
    c_rein = box(c, col(8), 488, w, hgt, "step", ["Reinstated"], None, 14)
    h(c, c_force, c_deiso, "flow", "release")
    h(c, c_deiso, c_rein, "flow", "reinstate")

    x6, x7 = b_handed.cx, c_deiso.cx
    c.arrow([(x6, b_handed.b), (x6, 440), (x7, 440), (x7, c_deiso.t)], "depends")
    label2(c, x6 + 8, 418, "released when the", "last holder hands back", "depends")
    x8 = b_closed.cx
    c.arrow([(x8, c_rein.t), (x8, b_closed.b)], "depends")
    label2(c, x8 - 8, 460, "close after", "reinstatement", "depends", anchor="end")

    box(c, 60, 610, 1660, 90, "record", [
        "A closes while C stays in force: C is still held by B, so A's link is released but nothing is removed (HSG250 §37)",
        "C is released only when its last holder hands back (HSG250 App 3 Q15) · B closes after the plant is reinstated"], None, 13)
    c.legend(740, [
        [(("box", "step"), "Status"), (("box", "build"), "End status"), (("box", "record"), "Rule note")],
        [(("arrow", "flow"), "Next step"), (("arrow", "depends"), "Waits for the other side")],
    ])
    save(c, "08-shared-isolation")


if __name__ == "__main__":
    readiness()
    context()
    planning()
    permit_lifecycle()
    isolation_lifecycle()
    relations()
    gates()
    shared()
