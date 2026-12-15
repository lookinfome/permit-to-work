"""Diagram style for the project's diagrams.

Grid canvas, coloured blocks, coloured labelled arrows whose tips touch the block edges,
and a legend at the bottom. Import Canvas to draw a diagram; run this file to rebuild the
starter canvas:

    python3 tools/diagrams.py <folder>

Works with the Mac's own Python 3.9. PNGs are rendered by Chrome headless (to_png).
"""
import os
import subprocess
import sys

FONT = "-apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# Block kinds: (fill, outline). Each diagram's legend explains the colours it uses.
KIND = {
    "people":   ("#E6F6F4", "#0F766E"),
    "step":     ("#EAF1FE", "#2563EB"),
    "core":     ("#DCE7FD", "#1D4ED8"),
    "build":    ("#E9F7EF", "#15803D"),
    "data":     ("#E9F7EF", "#15803D"),
    "present":  ("#F2EEFD", "#7C3AED"),
    "external": ("#F2EEFD", "#7C3AED"),
    "record":   ("#FEF4E6", "#D97706"),
}

# Arrow meanings: (colour, dashed)
ARROW = {
    "flow":     ("#2563EB", False),
    "back":     ("#DC2626", False),
    "notify":   ("#D97706", True),
    "data":     ("#15803D", False),
    "depends":  ("#1E293B", False),
    "startup":  ("#6B7280", True),
    "relation": ("#2563EB", False),
}


class Canvas:
    def __init__(self, width, height, title, subtitle):
        self.width = width
        self.height = height
        self.title = title
        self.subtitle = subtitle
        self.parts = []

    def add(self, markup):
        self.parts.append(markup)

    def text(self, x, y, value, size=12, colour="#374151", weight="400", anchor="start"):
        self.add(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{colour}">{value}</text>')

    def box(self, x, y, w, h, kind, lines, sub=None, title_size=15):
        """A block. lines: the title, one string per line. sub: a smaller line under it."""
        fill, outline = KIND[kind]
        stroke_width = 2.6 if kind == "core" else 1.6
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{fill}" stroke="{outline}" stroke-width="{stroke_width}"/>')
        line_gap = title_size + 4
        total = len(lines) * line_gap + (16 if sub else 0)
        first = y + (h - total) / 2 + title_size - 2
        centre = x + w / 2
        for index, line in enumerate(lines):
            self.text(centre, round(first + index * line_gap, 1), line, title_size, "#111827", "700", "middle")
        if sub:
            self.text(centre, round(first + len(lines) * line_gap - 2, 1), sub, 12, "#374151", "400", "middle")

    def diamond(self, centre_x, centre_y, half_w, half_h, kind, lines):
        """A decision."""
        fill, outline = KIND[kind]
        points = f"{centre_x},{centre_y - half_h} {centre_x + half_w},{centre_y} {centre_x},{centre_y + half_h} {centre_x - half_w},{centre_y}"
        self.add(f'<polygon points="{points}" fill="{fill}" stroke="{outline}" stroke-width="1.6"/>')
        first = centre_y - (len(lines) - 1) * 8 + 5
        for index, line in enumerate(lines):
            self.text(centre_x, first + index * 16, line, 13, "#111827", "700", "middle")

    def arrow(self, points, meaning, label=None, label_at=None, anchor="middle", head=True):
        """points: [(x, y), ...]. End the last point exactly on the target block's edge."""
        colour, dashed = ARROW[meaning]
        dash = ' stroke-dasharray="6 4"' if dashed else ""
        marker = f' marker-end="url(#m-{meaning})"' if head else ""
        path = " ".join(f"{px},{py}" for px, py in points)
        self.add(f'<polyline points="{path}" fill="none" stroke="{colour}" stroke-width="1.8"{dash}{marker}/>')
        if label:
            self.text(label_at[0], label_at[1], label, 11.5, colour, "600", anchor)

    def legend(self, y, rows):
        """rows: lists of (swatch, label). swatch: ("box", kind), ("diamond", kind), ("arrow", meaning)."""
        height = 44 + len(rows) * 36
        self.add(f'<rect x="45" y="{y}" width="{self.width - 90}" height="{height}" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1"/>')
        self.text(65, y + 26, "Legend", 12, "#111827", "700")
        for row_index, row in enumerate(rows):
            centre_y = y + 52 + row_index * 36
            column_width = (self.width - 130) / max(4, len(row))
            for item_index, (swatch, label) in enumerate(row):
                x = 65 + item_index * column_width
                if swatch[0] == "box":
                    fill, outline = KIND[swatch[1]]
                    stroke_width = 2.6 if swatch[1] == "core" else 1.6
                    self.add(f'<rect x="{x}" y="{centre_y - 11}" width="38" height="22" rx="4" fill="{fill}" stroke="{outline}" stroke-width="{stroke_width}"/>')
                elif swatch[0] == "diamond":
                    fill, outline = KIND[swatch[1]]
                    self.add(f'<polygon points="{x + 19},{centre_y - 12} {x + 38},{centre_y} {x + 19},{centre_y + 12} {x},{centre_y}" fill="{fill}" stroke="{outline}" stroke-width="1.6"/>')
                elif swatch[0] == "arrow":
                    colour, dashed = ARROW[swatch[1]]
                    dash = ' stroke-dasharray="6 4"' if dashed else ""
                    self.add(f'<line x1="{x}" y1="{centre_y}" x2="{x + 44}" y2="{centre_y}" stroke="{colour}" stroke-width="1.8"{dash} marker-end="url(#m-{swatch[1]})"/>')
                self.text(x + 54, centre_y + 4, label, 12, "#374151")

    def svg(self):
        markers = "".join(
            f'<marker id="m-{meaning}" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="10" markerHeight="10" '
            f'markerUnits="userSpaceOnUse" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="{colour}"/></marker>'
            for meaning, (colour, _) in ARROW.items()
        )
        head = (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.width}" height="{self.height}" viewBox="0 0 {self.width} {self.height}" font-family="{FONT}">\n'
            '<defs>\n'
            '<pattern id="gs" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M 12 0 L 0 0 0 12" fill="none" stroke="#e2e4e8" stroke-width="0.6"/></pattern>\n'
            '<pattern id="gl" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="url(#gs)"/><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#cdd1d6" stroke-width="0.9"/></pattern>\n'
            f'{markers}\n</defs>\n'
            f'<rect width="{self.width}" height="{self.height}" fill="#fbfbfb"/>\n'
            f'<rect width="{self.width}" height="{self.height}" fill="url(#gl)"/>\n'
            f'<text x="45" y="56" font-size="22" font-weight="700" fill="#111827">{self.title}</text>\n'
            f'<text x="45" y="82" font-size="13" fill="#6b7280">{self.subtitle}</text>\n'
        )
        return head + "\n".join(self.parts) + "\n</svg>\n"

    def save(self, folder, name):
        path = os.path.join(folder, name + ".svg")
        with open(path, "w") as handle:
            handle.write(self.svg())
        return path

    def to_png(self, svg_path):
        """Renders the SVG to a PNG at 2× next to it, with Chrome headless."""
        png_path = svg_path[:-4] + ".png"
        subprocess.run(
            [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2",
             f"--window-size={self.width},{self.height}", f"--screenshot={png_path}", "file://" + svg_path],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        return png_path


def starter():
    """The starter canvas: one of each block and arrow, with the full legend."""
    canvas = Canvas(1280, 700, "[Diagram title]", "[One line: what this diagram shows]")
    canvas.box(60, 150, 200, 90, "people", ["Person"], "people who use it")
    canvas.box(360, 150, 200, 90, "step", ["Step"], "our system or a step")
    canvas.box(660, 150, 200, 90, "core", ["Core"], "thick outline")
    canvas.box(960, 150, 200, 90, "external", ["Outside service"])
    canvas.box(360, 320, 200, 80, "data", ["Database"])
    canvas.box(60, 460, 1100, 50, "record", ["Record · log or notification store"], title_size=14)
    canvas.arrow([(260, 195), (360, 195)], "flow", "request", (310, 186))
    canvas.arrow([(560, 195), (660, 195)], "depends", "depends on", (610, 186))
    canvas.arrow([(860, 195), (960, 195)], "notify", "notifies", (910, 186))
    canvas.arrow([(460, 240), (460, 320)], "data", "reads / writes", (470, 285), anchor="start")
    canvas.arrow([(460, 150), (460, 115), (160, 115), (160, 150)], "back", "goes back", (310, 107))
    canvas.arrow([(1060, 240), (1060, 460)], "notify", "logged", (1070, 355), anchor="start")
    canvas.arrow([(760, 240), (760, 360), (560, 360)], "startup", "wired at startup", (660, 351))
    canvas.legend(546, [
        [(("box", "people"), "People"), (("box", "step"), "System or step"), (("box", "core"), "The core"),
         (("box", "data"), "Build or database"), (("box", "external"), "Outside service"), (("box", "record"), "Records, notes")],
        [(("arrow", "flow"), "Next step, request"), (("arrow", "back"), "Goes back"), (("arrow", "notify"), "Notifies, records"),
         (("arrow", "data"), "Reads or writes"), (("arrow", "depends"), "Depends on"), (("arrow", "startup"), "Startup only")],
    ])
    return canvas


if __name__ == "__main__":
    folder = sys.argv[1] if len(sys.argv) > 1 else "."
    canvas = starter()
    svg_path = os.path.abspath(canvas.save(folder, "diagram-starter"))
    print(canvas.to_png(svg_path))
