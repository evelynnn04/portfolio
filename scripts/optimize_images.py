"""Makes the web-sized WebP images the site serves, from the originals in source-images/.

source-images/ mirrors public/: for each original, e.g. source-images/projects/bara/bara_1.png,
it writes next to where the site expects it:
  public/projects/bara/bara_1.webp        full view (project gallery, full screen), at most 1920 px wide
  public/projects/bara/bara_1.thumb.webp  small view (home page cards, gallery thumbnails), at most 720 px wide
and skips any copy that is already newer than its original. The hero portrait
(source-images/photo/photo-1.png) gets a single public/photo/photo-1.webp.

src/data/projects.ts points at the .webp files; src/utils/asset.ts `thumb()` picks the small one.

Usage (from the repo root): py -3 scripts/optimize_images.py
Run it again after adding or replacing an original.
"""
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "source-images"
PUBLIC = ROOT / "public"
SOURCE_EXTS = {".png", ".jpg", ".jpeg"}

PROJECT_VARIANTS = [
    # suffix, max width, max height, quality
    (".webp", 1920, 1920, 82),
    (".thumb.webp", 720, 720, 78),
]
# The hero portrait shows at most 640 px tall; 2x for sharp screens.
HERO_VARIANTS = [(".webp", 1400, 1300, 85)]


def save_variant(src: Path, suffix: str, max_w: int, max_h: int, quality: int) -> int:
    out = (PUBLIC / src.relative_to(SOURCE)).with_suffix(suffix)
    if out.exists() and out.stat().st_mtime >= src.stat().st_mtime:
        return 0
    out.parent.mkdir(parents=True, exist_ok=True)
    im = ImageOps.exif_transpose(Image.open(src))
    has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
    im = im.convert("RGBA" if has_alpha else "RGB")
    im.thumbnail((max_w, max_h), Image.LANCZOS)  # only ever shrinks
    im.save(out, "WEBP", quality=quality, method=6, alpha_quality=90)
    return 1


def main():
    jobs = [(p, PROJECT_VARIANTS) for p in sorted((SOURCE / "projects").rglob("*"))
            if p.suffix.lower() in SOURCE_EXTS]
    jobs.append((SOURCE / "photo" / "photo-1.png", HERO_VARIANTS))

    written = before = after = 0
    for src, variants in jobs:
        for suffix, w, h, q in variants:
            written += save_variant(src, suffix, w, h, q)
        before += src.stat().st_size
        after += (PUBLIC / src.relative_to(SOURCE)).with_suffix(variants[0][0]).stat().st_size
    print(f"{len(jobs)} images, {written} files written; "
          f"full-size total {before / 2**20:.1f} MB -> {after / 2**20:.1f} MB")


if __name__ == "__main__":
    main()
