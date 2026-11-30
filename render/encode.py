"""PNG snímky z render/hala.py → videa a plakáty do public/video.

  python render/encode.py <složka se snímky f_0001.png …>

Klip stavba = snímky 1–216, oblet = 217–590 (smyčka, 374 snímků = 360°). Každý ve 1080p a 720p (mobil).
Potřebuje `pip install imageio-ffmpeg` (ffmpeg je přibalený).
"""

import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg
from PIL import Image

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
src = Path(sys.argv[1])
out = Path(__file__).resolve().parent.parent / "public" / "video"
out.mkdir(parents=True, exist_ok=True)

CLIPS = {"stavba": (1, 216), "oblet": (217, 590)}
SIZES = {"1080": (1920, 26), "720": (1280, 28)}  # šířka, CRF
FPS = 21  # render je ve 24 fps, přehrává se o 12,5 % pomaleji

for name, (a, b) in CLIPS.items():
    for label, (width, crf) in SIZES.items():
        target = out / f"hala-{name}-{label}.mp4"
        cmd = [
            FFMPEG, "-y", "-loglevel", "error",
            "-framerate", str(FPS), "-start_number", str(a), "-i", str(src / "f_%04d.png"),
            "-frames:v", str(b - a + 1),
            "-vf", f"scale={width}:-2:flags=lanczos",
            "-c:v", "libx264", "-preset", "slow", "-crf", str(crf),
            "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an",
            str(target),
        ]
        subprocess.run(cmd, check=True)
        print(f"{target.name}: {target.stat().st_size / 1e6:.1f} MB")

# Plakáty: začátek stavby (LCP) a hotová hala (pro omezení pohybu).
for frame, name in ((1, "hala-start"), (216, "hala-hotova")):
    Image.open(src / f"f_{frame:04d}.png").convert("RGB").resize((1600, 900), Image.LANCZOS).save(out / f"{name}.webp", quality=80, method=6)
    print(f"{name}.webp: {(out / f'{name}.webp').stat().st_size / 1e3:.0f} kB")
