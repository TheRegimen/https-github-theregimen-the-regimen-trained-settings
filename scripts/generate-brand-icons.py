from pathlib import Path

from PIL import Image, ImageDraw


PROJECT_ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIRECTORY = PROJECT_ROOT / "public"
BACKGROUND = "#06080b"
LIGHT_BACKGROUND = "#ffffff"
ACCENT = "#4f74b2"
FOREGROUND = "#ffffff"
LIGHT_FOREGROUND = "#06080b"
MASTER_SIZE = 1024
SCALE = MASTER_SIZE / 64


def box(left, top, right, bottom):
    return tuple(round(value * SCALE) for value in (left, top, right, bottom))


def point_list(points):
    return [(round(x * SCALE), round(y * SCALE)) for x, y in points]


def build_master(background, foreground):
    image = Image.new("RGBA", (MASTER_SIZE, MASTER_SIZE), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)

    draw.rectangle(
        box(0, 0, 64, 64),
        fill=background,
    )
    draw.polygon(
        point_list([(9, 14), (59, 14), (54, 22), (37, 22), (18, 51), (18, 34), (25, 22), (5, 22)]),
        fill=ACCENT,
    )
    draw.polygon(
        point_list([(17, 53), (33, 24), (41, 24), (25, 53)]),
        fill=foreground,
    )
    draw.rounded_rectangle(
        box(31, 24, 58, 45),
        radius=round(10.5 * SCALE),
        fill=foreground,
    )
    draw.polygon(
        point_list([(28, 34), (40, 34), (46, 44), (23, 44)]),
        fill=foreground,
    )
    draw.rounded_rectangle(
        box(36, 31, 50, 38),
        radius=round(3.5 * SCALE),
        fill=background,
    )
    draw.polygon(
        point_list([(35, 39), (46, 38), (58, 53), (45, 53), (33, 42)]),
        fill=foreground,
    )

    return image


def save_png(master, filename, size):
    output = master.resize((size, size), Image.Resampling.LANCZOS)
    output.save(PUBLIC_DIRECTORY / filename, optimize=True)


def main():
    master = build_master(BACKGROUND, FOREGROUND)
    light_master = build_master(LIGHT_BACKGROUND, LIGHT_FOREGROUND)

    save_png(master, "favicon-48x48.png", 48)
    save_png(light_master, "favicon-light-48x48.png", 48)
    save_png(master, "apple-touch-icon.png", 180)
    save_png(master, "icon-192.png", 192)
    save_png(master, "icon-512.png", 512)

    master.save(
        PUBLIC_DIRECTORY / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )


if __name__ == "__main__":
    main()
