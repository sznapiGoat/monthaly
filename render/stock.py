"""Stock záběr montáže (Pexels) → tmavé video do hero v barvách MontHaly, jako u @blazek.design.

  python render/stock.py <originál.mp4>

Originál: https://www.pexels.com/video/33893660/ (David Pickup, licence Pexels, 4K).
Zrcadlí se, aby holá konstrukce byla vpravo (vlevo je text), ořízne se horizont s krajinou,
odbarví a ztmaví do tmavě modré z logomanuálu, zpomalí a spojí tam a zpět do smyčky bez švu.
Potřebuje `pip install imageio-ffmpeg`.
"""

import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
src = sys.argv[1]
out = Path(__file__).resolve().parent.parent / "public" / "video"
out.mkdir(parents=True, exist_ok=True)

START, LENGTH = 0, 12  # s z originálu, zpomalené na 15 s, smyčka 30 s
GRADE = (
    "hflip,crop=iw:ih*0.78:0:ih*0.22,"
    "eq=contrast=1.2:brightness=-0.16:saturation=0,"
    "colorchannelmixer=rr=0.72:gg=0.84:bb=1.15,"
    "curves=all='0/0.05 0.6/0.42 1/0.8'"
)
SIZES = {"1080": (1920, 30), "720": (1280, 31)}  # šířka, CRF (tmavý obraz bez detailu snese víc)

for label, (width, crf) in SIZES.items():
    target = out / f"stock-montaz-{label}.mp4"
    vf = (
        f"{GRADE},scale={width}:-2:flags=lanczos,setpts=1.25*PTS,fps=24,"
        "split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0"
    )
    cmd = [
        FFMPEG, "-y", "-loglevel", "error",
        "-ss", str(START), "-t", str(LENGTH), "-i", src,
        "-filter_complex", vf,
        "-c:v", "libx264", "-preset", "slow", "-crf", str(crf),
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an",
        str(target),
    ]
    subprocess.run(cmd, check=True)
    print(f"{target.name}: {target.stat().st_size / 1e6:.1f} MB")

# Plakát = první snímek smyčky (LCP, při omezení pohybu zůstane jen on).
poster = out / "stock-montaz.webp"
subprocess.run(
    [FFMPEG, "-y", "-loglevel", "error", "-ss", str(START), "-i", src, "-frames:v", "1",
     "-vf", f"{GRADE},scale=1600:-2:flags=lanczos", "-quality", "78", str(poster)],
    check=True,
)
print(f"{poster.name}: {poster.stat().st_size / 1e3:.0f} kB")
