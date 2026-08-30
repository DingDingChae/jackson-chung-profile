from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = 1200, 630
BACKGROUND = (15, 79, 74)
CREAM = (250, 246, 237)
ACCENT = (210, 122, 82)
MUTED = (184, 214, 204)


def font(size: int, bold: bool = False):
    candidates = [
        Path(r"C:\Windows\Fonts\georgiab.ttf" if bold else r"C:\Windows\Fonts\georgia.ttf"),
        Path(r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size)
    return ImageFont.load_default()


def render() -> Image.Image:
    image = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
    draw = ImageDraw.Draw(image)

    draw.rounded_rectangle((64, 64, 1136, 566), radius=28, outline=(64, 126, 116), width=2)
    draw.ellipse((82, 82, 252, 252), fill=ACCENT)
    draw.text((122, 105), "JC", font=font(64, bold=True), fill=CREAM)
    draw.text((300, 94), "JACKSON CHUNG", font=font(24, bold=True), fill=MUTED)
    draw.text((300, 140), "Professional Profile", font=font(66, bold=True), fill=CREAM)
    draw.text((300, 226), "Customer service · Operations · Technology support", font=font(28), fill=MUTED)

    draw.line((104, 338, 1096, 338), fill=(64, 126, 116), width=2)
    draw.text((104, 378), "A dependable, people-first professional", font=font(36, bold=True), fill=CREAM)
    draw.text((104, 432), "Ontario, Canada", font=font(28), fill=MUTED)
    draw.text((104, 506), "linkedin.com/in/jackson-c-294661259", font=font(22), fill=ACCENT)
    draw.text((1018, 500), "01", font=font(34, bold=True), fill=ACCENT)
    return image


if __name__ == "__main__":
    generated = render()
    root_target = ROOT / "social-preview.png"
    served_target = ROOT / "public" / "social-preview.png"
    generated.save(root_target, format="PNG", optimize=True)
    root_target_bytes = root_target.read_bytes()
    served_target.write_bytes(root_target_bytes)
    if served_target.read_bytes() != root_target_bytes:
        raise SystemExit("Served social preview is not byte-identical to the root image.")
    print(f"Generated {root_target} and byte-identical {served_target} ({len(root_target_bytes)} bytes).")
