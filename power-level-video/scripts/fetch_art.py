#!/usr/bin/env python3
"""Download the character cut-outs used by the video into public/characters/.

The art belongs to its owners (Fuse / Kawakami / Kodansha / 8bit / game
studios) and is fetched from the fan wiki at build time instead of being
committed to the repo. Each image is trimmed to its visible pixels and
downscaled so the longest side is at most 1200px.

Usage:  python3 scripts/fetch_art.py
"""
import io
import json
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "characters"
API = "https://tensura.fandom.com/api.php"
UA = {"User-Agent": "Mozilla/5.0 (power-level-video art fetcher)"}

# local name -> wiki file name
ART = {
    "satoru": "SatoruMikamiManga.png",
    "slime-newborn": "Rimuru_Slime_Anime.png",
    "slime-sage": "Rimuru_(Slime)_Manga.png",
    "slime-alert": "Rimuru_Slime_Anime_Alert.png",
    "slime-watercolor": "RimuruSlimeManga.png",
    "slime-droplet": "Rimuru_Tempest_-Reincarnated-.png",
    "human-mask": "RimuruHumanManga.png",
    "slime-flame": "Rimuru_Tempest_-Scarlet_Ogre_Slime-_Clean_Version.png",
    "human-coat": "Rimuru_Human_Anime.PNG",
    "human-sword-ln": "RimuruTempestLN-color.png",
    "riding-ranga": "Rimuru_Tempest_LN_Vol_2.png",
    "teacher": "Rimuru_Tempest_-Youthful_Pupil-.png",
    "swordsman": "Rimuru_Tempest_-Swordsmanship_Forge-.png",
    "forsaken": "Rimuru_Tempest_-Forsaken_Future-_Clean_Version.png",
    "demon-lord-manga": "Demon_Lord_Rimuru_Manga.png",
    "lord-of-wisdom": "Rimuru_Tempest_-Lord_of_Wisdom-.png",
    "worldmaker": "Rimuru_Tempest_-Worldmaker-_Clean_Version.png",
    "walpurgis": "Demon_Lord_Rimuru_Walpurgis_LN.png",
    "demon-lord-ln": "Demon_Lord_Rimuru_LN.png",
    "throne": "Rimuru_Tempest_-The_True_Demon_Lord-_Clean_Version.png",
    "council": "Rimuru_Tempest_Main.png",
    "sovereign": "Rimuru_Tempest_-Stately_Sovereign-.png",
    "chancellor": "Rimuru_Tempest_-The_Chancellor_of_Prosperity-.png",
    "harmonizer": "Rimuru_Tempest_-Harmonizer_of_Monsters_and_Humans-.png",
    "sacred-sun": "Rimuru_Tempest_-Sacred_Sun_of_Tempest-_Clean_Version.png",
    "ultimate-slime": "Rimuru_Ultimate_Slime_Colored_LN.png",
    "true-dragon": "Rimuru_Tempest_True_Dragon_LN.png",
    "ln-vol19": "LN_Rimuru_Vol_19.png",
    "rimuru-shizu": "Rimuru_and_Shizue_Anime.png",
    # ---- subordinates ranking ----
    "sub-gobta": "Gobta_LN_Rendered.png",
    "sub-hakurou": "Hakurou_-White_Slash-.png",
    "sub-souka": "SoukaManga.png",
    "sub-zonda": "Zonda_Anime.png",
    "sub-venom": "Venom.png",
    "sub-treyni": "Treyni_-The_Spider_Witch-.png",
    "sub-agera": "Agera_LN.png",
    "sub-esprit": "Esprit_LN.png",
    "sub-adalmann": "Adalman_-Wight_King-_Clean_Version.png",
    "sub-veyron": "Veyron_Anime.png",
    "sub-venti": "Venti_LN.png",
    "sub-gabiru": "Gabiru_-The_Badlands_Dragonewt-.png",
    "sub-souei": "Souei_-Spy_in_the_Shadows-.png",
    "sub-moss": "Moss_LN.png",
    "sub-apito": "Divine_Apito_LN.png",
    "sub-kumara": "Kumara_Human_(Adult)_LN.png",
    "sub-beretta": "Beretta_-Arch_Golem-.png",
    "sub-geld": "Geld_Uniform_Anime.png",
    "sub-ultima": "Ultima_LN.png",
    "sub-testarossa": "Testarossa_LN.png",
    "sub-shion": "Shion_-The_Purple_Ogre_General-_Clean_Version.png",
    "sub-ranga": "Ranga_-Tempest_Star_Wolf-.png",
    "sub-carrera": "Carrera_LN.png",
    "sub-diablo": "Diablo_-The_Black_Progenitor-.png",
    "sub-benimaru": "Benimaru_-Samurai_General_of_Hellfire-.png",
    "sub-zegion": "LN_13_09.png",
}


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def resolve_urls(files):
    titles = "|".join("File:" + f for f in files)
    q = urllib.parse.urlencode(
        {"action": "query", "titles": titles, "prop": "imageinfo",
         "iiprop": "url", "format": "json"})
    data = json.loads(get(f"{API}?{q}"))
    urls = {}
    for page in data["query"]["pages"].values():
        info = page.get("imageinfo")
        if info:
            urls[page["title"].removeprefix("File:").replace(" ", "_")] = info[0]["url"]
    return urls


# Images that ship on a solid white page: the white connected to the border
# is flood-filled out so only the line art remains.
WHITE_BACKGROUND = {"satoru", "true-dragon", "sub-zegion"}


def knock_out_white(im: Image.Image) -> Image.Image:
    from PIL import ImageDraw

    rgb = im.convert("RGB")
    sentinel = (255, 0, 254)
    w, h = rgb.size
    seeds = [(x, y) for x in range(0, w, max(1, w // 20)) for y in (0, h - 1)]
    seeds += [(x, y) for y in range(0, h, max(1, h // 20)) for x in (0, w - 1)]
    for s in seeds:
        if rgb.getpixel(s) != sentinel and min(rgb.getpixel(s)) > 225:
            ImageDraw.floodfill(rgb, s, sentinel, thresh=40)
    out = im.copy()
    px_src, px_out = rgb.load(), out.load()
    for y in range(h):
        for x in range(w):
            if px_src[x, y] == sentinel:
                px_out[x, y] = (255, 255, 255, 0)
    return out


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    files = list(ART.values())
    urls = {}
    for i in range(0, len(files), 40):
        urls.update(resolve_urls(files[i:i + 40]))
    failed = []
    for name, wiki_file in ART.items():
        dest = OUT / f"{name}.png"
        if dest.exists():
            continue
        url = urls.get(wiki_file)
        if not url:
            failed.append(wiki_file)
            continue
        im = Image.open(io.BytesIO(get(url))).convert("RGBA")
        if name in WHITE_BACKGROUND:
            im = knock_out_white(im)
        bbox = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
        if bbox:
            im = im.crop(bbox)
        im.thumbnail((1200, 1200), Image.LANCZOS)
        im.save(dest, optimize=True)
        print(f"{name:18s} {im.width}x{im.height}")
    if failed:
        print("could not resolve:", ", ".join(failed), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
