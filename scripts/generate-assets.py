"""Derive web assets from the official Novelgrasp brand files.

Sources, never modified:

  public/novelgrasp-logo.png     black wordmark on transparent
  public/novelgrasp-favicon.png  black gripper mark on transparent

Outputs:

  public/novelgrasp-logo-trimmed.png  logo without its transparent padding
  src/app/favicon.ico, icon.png       gripper mark, centred on a white tile
  src/app/apple-icon.png              the same, with room for iOS corner masking
  public/opengraph-image.png, public/twitter-image.png

Run with any Python that has Pillow:

    python scripts/generate-assets.py
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
APP = ROOT / "src" / "app"

WHITE = (255, 255, 255, 255)
INK = "#101413"
SLATE = "#4b5452"
TAGLINE = ["Building machines that", "learn through experience."]


def trimmed(name):
    """Crop to the visible mark, ignoring near-transparent edge noise."""
    img = Image.open(PUBLIC / name).convert("RGBA")
    solid = img.getchannel("A").point(lambda a: 255 if a >= 24 else 0)
    return img.crop(solid.getbbox())


def fit_width(img, width):
    return img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)


def icon(mark, size, padding, radius):
    """Centre the mark on a white tile. Padding and radius are fractions of size.

    The white tile keeps the black mark visible on dark browser tabs.
    """
    ss = 4 if size < 256 else 2
    full = size * ss
    tile = Image.new("RGBA", (full, full), (0, 0, 0, 0))
    ImageDraw.Draw(tile).rounded_rectangle(
        (0, 0, full - 1, full - 1), round(full * radius), fill=WHITE
    )
    glyph = fit_width(mark, round(full * (1 - 2 * padding)))
    tile.alpha_composite(glyph, ((full - glyph.width) // 2, (full - glyph.height) // 2))
    return tile.resize((size, size), Image.LANCZOS)


def load_font(names, size):
    for name in names:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default(size)


def social_card(logo):
    card = Image.new("RGBA", (1200, 630), WHITE)
    card.alpha_composite(fit_width(logo, 560), (80, 84))
    draw = ImageDraw.Draw(card)
    draw.line([(80, 300), (1120, 300)], fill=INK, width=2)
    bold = load_font(["seguisb.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf"], 64)
    regular = load_font(["segoeui.ttf", "arial.ttf", "DejaVuSans.ttf"], 28)
    for i, line in enumerate(TAGLINE):
        draw.text((78, 330 + i * 76), line, font=bold, fill=INK)
    draw.text(
        (80, 532), "Independent AI robotics research laboratory", font=regular, fill=SLATE
    )
    return card.convert("RGB")


def main():
    logo = trimmed("novelgrasp-logo.png")
    height = 120
    web_logo = logo.resize((round(logo.width * height / logo.height), height), Image.LANCZOS)
    web_logo.save(PUBLIC / "novelgrasp-logo-trimmed.png", optimize=True)
    print("logo", web_logo.size)

    mark = trimmed("novelgrasp-favicon.png")
    icon(mark, 512, 0.08, 0.16).save(APP / "icon.png", optimize=True)
    icon(mark, 180, 0.16, 0).convert("RGB").save(APP / "apple-icon.png", optimize=True)
    sizes = [icon(mark, s, 0.0625, 0.16) for s in (16, 32, 48)]
    sizes[-1].save(
        APP / "favicon.ico",
        sizes=[i.size for i in sizes],
        append_images=sizes[:-1],
    )

    card = social_card(logo)
    card.save(PUBLIC / "opengraph-image.png", optimize=True)
    card.save(PUBLIC / "twitter-image.png", optimize=True)


if __name__ == "__main__":
    main()
