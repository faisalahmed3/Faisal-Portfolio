#!/usr/bin/env python3
"""Build the seamless looping hero clip + stills from the uploaded intro video.

Usage:
  python3 scripts/build-hero-assets.py --video intro.mp4 [--photo me.png] [--crop W:H:X:Y]

Requires: ffmpeg (libx264, libvpx-vp9, libopus), numpy, Pillow.
Outputs (relative to project root):
  public/hero/hero.mp4, public/hero/hero.webm, public/hero/poster.webp, public/portrait-bust.webp, public/og.jpg
"""
import argparse, subprocess, tempfile, wave, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
XF = 0.5          # cross-fade length in seconds
LOOP_SECONDS = 10 # use about the first 10 s
OUT_W = 768       # hero width; aspect is 768:960

def run(*a):
    subprocess.run([str(x) for x in a], check=True)

def probe(video):
    j = json.loads(subprocess.check_output(["ffprobe","-v","error","-print_format","json","-show_streams","-show_format",str(video)]))
    v = next(s for s in j["streams"] if s["codec_type"]=="video")
    a = next((s for s in j["streams"] if s["codec_type"]=="audio"), None)
    fps = eval(v["r_frame_rate"])
    return int(v["width"]), int(v["height"]), fps, float(j["format"]["duration"]), a

def detect_crop(video, w, h, dur):
    """Find the person via edge energy (the backdrop is a smooth gradient), then
    make a head-to-toe 4:5 crop centred on them."""
    ts = np.linspace(0.5, max(dur-0.5, 1), 6)
    acc = np.zeros((h, w), np.float32)
    for t in ts:
        raw = subprocess.check_output(["ffmpeg","-v","error","-ss",f"{t:.2f}","-i",str(video),"-frames:v","1",
                                       "-f","rawvideo","-pix_fmt","gray","-"])
        g = np.frombuffer(raw, np.uint8).reshape(h, w).astype(np.float32)
        gx = np.abs(np.diff(g, axis=1, prepend=g[:, :1])); gy = np.abs(np.diff(g, axis=0, prepend=g[:1]))
        acc += (np.hypot(gx, gy) > 10)
    mask = acc >= 3
    cols = np.where(mask.sum(0) > 6)[0]; rows = np.where(mask.sum(1) > 6)[0]
    x0, x1, y0, y1 = cols.min(), cols.max(), rows.min(), rows.max()
    pad = int(0.02 * h)
    y0 = max(0, y0 - pad); y1 = min(h, y1 + pad)
    ch = y1 - y0; cw = int(round(ch * 0.8))
    cx = (x0 + x1) // 2
    x = int(np.clip(cx - cw // 2, 0, w - cw))
    return cw - cw % 2, ch - ch % 2, x, y0

def measure_white(video, w, h, dur, crop):
    """Backdrop brightness from the outer ring of the crop -> colorlevels white point."""
    cw, ch, cx, cy = crop
    vals = []
    for t in np.linspace(0.5, dur - 0.5, 5):
        raw = subprocess.check_output(["ffmpeg","-v","error","-ss",f"{t:.2f}","-i",str(video),"-frames:v","1",
                                       "-f","rawvideo","-pix_fmt","gray","-"])
        g = np.frombuffer(raw, np.uint8).reshape(h, w)[cy:cy+ch, cx:cx+cw]
        r = 8
        vals.append(np.concatenate([g[:r].ravel(), g[:, :r].ravel(), g[:, -r:].ravel()]))
    p = np.percentile(np.concatenate(vals), 1) / 255.0 - 0.03  # a little below the darkest backdrop so blotchy gradients clip to white
    return float(min(0.98, p))

def read_wav_f32(path):
    with wave.open(str(path)) as f:
        ch, sr, n = f.getnchannels(), f.getframerate(), f.getnframes()
        d = np.frombuffer(f.readframes(n), np.int16).reshape(-1, ch).astype(np.float32) / 32768
    return d, sr

def write_wav(path, d, sr):
    with wave.open(str(path), "wb") as f:
        f.setnchannels(d.shape[1]); f.setsampwidth(2); f.setframerate(sr)
        f.writeframes((np.clip(d, -1, 1) * 32767).astype(np.int16).tobytes())

def loop_audio(src_wav, dst_wav, dur):
    """Sample-accurate equal-power cross-fade: out = xfade(tail -> head) + body."""
    d, sr = read_wav_f32(src_wav)
    d = d[: int(dur * sr)]
    n = int(XF * sr); total = len(d)
    tail, body = d[total - n:], d[: total - n]
    t = np.linspace(0, np.pi / 2, n, dtype=np.float32)[:, None]
    mix = tail * np.cos(t) + body[:n] * np.sin(t)
    out = np.concatenate([mix, body[n:]], axis=0)
    write_wav(dst_wav, out, sr)
    return len(out) / sr

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", required=True)
    ap.add_argument("--photo", help="optional front-facing photo for the ID card / OG image")
    ap.add_argument("--crop", help="W:H:X:Y override for the person crop (source pixels)")
    ap.add_argument("--photo-crop", default="560:700:160:80", help="W:H:X:Y of the head-to-shirt crop in the photo")
    ap.add_argument("--white", type=float, default=None, help="colorlevels *imax (default: auto-measured from the backdrop, max 0.98)")
    args = ap.parse_args()

    video = Path(args.video)
    w, h, fps, dur, audio = probe(video)
    dur = min(dur, LOOP_SECONDS)
    cw, ch, cx, cy = map(int, args.crop.split(":")) if args.crop else detect_crop(video, w, h, dur)
    print(f"source {w}x{h}@{fps:g} {dur:.2f}s  crop={cw}:{ch}:{cx}:{cy}")
    out_h = round(OUT_W * 1.25)
    if args.white is None:
        args.white = measure_white(video, w, h, dur, (cw, ch, cx, cy))
    print(f"white point {args.white:.3f}")
    (ROOT / "public/hero").mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        wav_in, wav_loop = td / "in.wav", td / "loop.wav"
        run("ffmpeg","-v","error","-y","-t",dur,"-i",video,"-vn","-ac","1","-ar","48000","-c:a","pcm_s16le",wav_in)
        loop_len = loop_audio(wav_in, wav_loop, dur)

        vf = (f"[0:v]trim=0:{dur},setpts=PTS-STARTPTS,crop={cw}:{ch}:{cx}:{cy},scale={OUT_W}:{out_h}:flags=lanczos,"
              f"colorlevels=rimax={args.white}:gimax={args.white}:bimax={args.white},format=yuv420p,split[s1][s2];"
              f"[s1]trim={dur-XF}:{dur},setpts=PTS-STARTPTS[a];"
              f"[s2]trim=0:{dur-XF},setpts=PTS-STARTPTS[b];"
              f"[a][b]xfade=transition=fade:duration={XF}:offset=0,format=yuv420p[v]")
        common = ["-y","-v","error","-t",dur,"-i",video,"-i",wav_loop,"-filter_complex",vf,"-map","[v]","-map","1:a","-r",f"{fps:g}"]
        run("ffmpeg",*common,"-c:v","libx264","-crf",24,"-preset","slow","-pix_fmt","yuv420p","-c:a","aac","-b:a","96k","-movflags","+faststart",ROOT/"public/hero/hero.mp4")
        run("ffmpeg",*common,"-c:v","libvpx-vp9","-crf",36,"-b:v",0,"-row-mt",1,"-c:a","libopus","-b:a","80k",ROOT/"public/hero/hero.webm")
        print(f"loop length ≈ {loop_len:.3f}s")
        # poster (first frame) so the hero paints instantly and works with reduced motion
        poster = td / "poster.png"
        run("ffmpeg","-v","error","-y","-i",ROOT/"public/hero/hero.mp4","-frames:v","1",poster)
        Image.open(poster).convert("RGB").save(ROOT / "public/hero/poster.webp", quality=82, method=6)

        # portrait still
        if args.photo:
            im = Image.open(args.photo).convert("RGB")
            pw, ph, px, py = map(int, args.photo_crop.split(":"))
            portrait = im.crop((px, py, px + pw, py + ph))
        else:
            frame = td / "frame.png"
            run("ffmpeg","-v","error","-y","-ss","5","-i",video,"-frames:v","1","-vf",f"crop={cw}:{int(cw*1.25*0.45)}:{cx}:{cy}",frame)
            portrait = Image.open(frame).convert("RGB")
        portrait = portrait.resize((480, 600), Image.LANCZOS)
        portrait.save(ROOT / "public/portrait-bust.webp", quality=88, method=6)

        # og.jpg 1200x630 (paper background, portrait right)
        og = Image.new("RGB", (1200, 630), (244, 242, 238))
        p = portrait.resize((504, 630), Image.LANCZOS)
        og.paste(p, (1200 - 504, 0))
        d = ImageDraw.Draw(og)
        def font(sz):
            for f in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",):
                try: return ImageFont.truetype(f, sz)
                except Exception: pass
            return ImageFont.load_default()
        d.text((64, 200), "Md. Faisal Ahmed", font=font(56), fill=(13, 13, 13))
        d.text((64, 280), "Full Stack Developer", font=font(34), fill=(119, 117, 111))
        og.save(ROOT / "public/og.jpg", quality=86)
    print("done")

if __name__ == "__main__":
    main()
