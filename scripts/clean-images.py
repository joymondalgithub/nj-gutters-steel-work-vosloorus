"""
Local image cleanup utility for N.J Gutters and steel work.

Safely trims outer solid-black phone screenshot bars (top/bottom letterbox bars)
from images in public/images/gallery/ without distorting aspect ratios or breaking layout.

Usage:
    python scripts/clean-images.py
"""

from pathlib import Path
import sys

try:
    from PIL import Image, ImageChops
except ImportError:
    print("Pillow is required. Install with: pip install pillow")
    sys.exit(1)

GALLERY_DIR = Path(__file__).resolve().parent.parent / "public" / "images" / "gallery"
TARGET_FILES = [
    "service-home-additions.jpeg",
]


def trim_black_bars(image_path: Path, threshold: int = 18) -> bool:
    """Trim uniform near-black outer letterbox bars from top/bottom/sides."""
    with Image.open(image_path) as img:
        rgb = img.convert("RGB")
        bg = Image.new("RGB", rgb.size, (0, 0, 0))
        diff = ImageChops.difference(rgb, bg)
        # Boost difference above threshold so near-black compression artifacts are ignored
        diff = diff.point(lambda p: 255 if p > threshold else 0)
        bbox = diff.getbbox()
        if not bbox:
            return False

        left, upper, right, lower = bbox
        # Only crop if meaningful letterbox bars (> 12px) were detected
        if upper > 12 or (rgb.height - lower) > 12 or left > 12 or (rgb.width - right) > 12:
            cropped = rgb.crop(bbox)
            cropped.save(image_path, format="JPEG", quality=92, optimize=True)
            print(f"Trimmed {image_path.name}: {rgb.size} -> {cropped.size}")
            return True
    return False


def main() -> None:
    if not GALLERY_DIR.exists():
        print(f"Gallery directory not found: {GALLERY_DIR}")
        sys.exit(1)

    trimmed_count = 0
    for name in TARGET_FILES:
        target = GALLERY_DIR / name
        if target.exists() and trim_black_bars(target):
            trimmed_count += 1

    print(f"Done. Trimmed {trimmed_count} image(s).")


if __name__ == "__main__":
    main()
