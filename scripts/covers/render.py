"""Render portfolio covers: brand-colour field, big headline, real screenshots in device frames."""
import json, subprocess, sys, pathlib, html

P = pathlib.Path("/Users/hammad/Projects/Hammad portfolio/repo/public/projects")
OUT = pathlib.Path(__file__).parent / "out"
OUT.mkdir(exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

PROJECTS = json.load(open(pathlib.Path(__file__).parent / "projects.json"))

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden}
body{font-family:"Inter","SF Pro Display",-apple-system,Helvetica,Arial,sans-serif;
 background:radial-gradient(120% 90% at 50% 0%,var(--bg2) 0%,var(--bg1) 62%);color:var(--ink);position:relative}
body:before{content:"";position:absolute;inset:0;
 background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px);background-size:22px 22px;opacity:var(--dots)}
.top{position:absolute;left:0;right:0;top:calc(var(--h)*.07);text-align:center;z-index:3;padding:0 6%}
.eyebrow{display:inline-block;font-size:calc(var(--h)*.022);font-weight:700;letter-spacing:.14em;text-transform:uppercase;
 color:var(--accent);margin-bottom:calc(var(--h)*.018)}
h1{font-size:calc(var(--h)*var(--hs));line-height:1.04;font-weight:800;letter-spacing:-.025em;max-width:none;margin:0 auto}
h1 em{font-style:normal;color:var(--accent)}
.word{position:absolute;left:0;right:0;bottom:calc(var(--h)*-.035);text-align:center;font-weight:900;
 font-size:var(--wfs);letter-spacing:-.04em;line-height:1;color:var(--wordc);z-index:1;white-space:nowrap}
.stage{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--h)*var(--sb));z-index:2}
.laptop{width:calc(var(--h)*var(--lw));position:relative;filter:drop-shadow(0 calc(var(--h)*.04) calc(var(--h)*.05) rgba(0,0,0,.45))}
.lid{background:#0d0d0f;border-radius:calc(var(--h)*.022) calc(var(--h)*.022) 0 0;padding:calc(var(--h)*.016);border:2px solid #2b2b30}
.lid img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:4px}
.base{height:calc(var(--h)*.026);background:linear-gradient(#cfd0d4,#8e9096);margin:0 -7%;border-radius:0 0 calc(var(--h)*.03) calc(var(--h)*.03);position:relative}
.base:after{content:"";position:absolute;left:42%;right:42%;top:0;height:35%;background:#7a7c82;border-radius:0 0 8px 8px}
.phone{position:absolute;width:calc(var(--h)*var(--pw));right:calc(var(--h)*-.07);bottom:calc(var(--h)*-.01);background:#0d0d0f;
 border-radius:calc(var(--h)*.04);padding:calc(var(--h)*.009);border:2px solid #2b2b30;filter:drop-shadow(0 20px 30px rgba(0,0,0,.5))}
.phone img{display:block;width:100%;aspect-ratio:var(--pa);object-fit:cover;object-position:top;border-radius:calc(var(--h)*.032)}
.phones{display:flex;gap:calc(var(--h)*.03);align-items:flex-end}
.phones .phone{position:relative;right:auto;bottom:auto;width:calc(var(--h)*.27*var(--ps))}
.phones .phone:nth-child(2){width:calc(var(--h)*.32*var(--ps));margin-bottom:calc(var(--h)*.03)}
.win{width:calc(var(--W)*.9);background:rgba(10,10,12,.72);border:1px solid rgba(255,255,255,.14);border-radius:calc(var(--h)*.03);
 padding:calc(var(--h)*.03);backdrop-filter:blur(6px);box-shadow:0 30px 80px rgba(0,0,0,.45)}
.bar{display:flex;gap:8px;align-items:center;margin-bottom:calc(var(--h)*.03);color:rgba(255,255,255,.7);font-size:calc(var(--h)*.022);font-weight:600}
.bar i{width:12px;height:12px;border-radius:50%;background:#555;display:inline-block}.bar i:nth-child(1){background:#ff5f57}.bar i:nth-child(2){background:#febc2e}.bar i:nth-child(3){background:#28c840}
.bar span{margin-left:12px;letter-spacing:.04em}
.flow{display:flex;align-items:stretch;gap:calc(var(--h)*.028)}
.node{flex:1;min-height:calc(var(--h)*.26);background:#f4f3ef;color:#17171a;border-radius:calc(var(--h)*.018);padding:calc(var(--h)*.022);position:relative;display:flex;flex-direction:column;gap:calc(var(--h)*.01)}
.node:not(:last-child):after{content:"→";position:absolute;right:calc(var(--h)*-.026);top:42%;color:var(--accent);font-size:calc(var(--h)*.03);font-weight:800}
.node.trigger{background:var(--accent);color:#0c0c0c}.node.result{background:#fff;box-shadow:inset 0 0 0 3px var(--accent)}
.node small{font-size:calc(var(--h)*.019);font-weight:700;opacity:.6;text-transform:uppercase;letter-spacing:.06em}
.node b{font-size:calc(var(--h)*.034);line-height:1.18;letter-spacing:-.01em}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}.chips span{font-size:calc(var(--h)*.019);font-weight:700;padding:4px 9px;border-radius:99px;background:rgba(0,0,0,.08)}
"""


def page(p, w, h):
    lw = p.get("lw", 0.98 if w / h < 1.5 else 0.88)
    hs = p.get("hs", 0.072 if w / h < 1.5 else 0.074)
    wfs = min(h * 0.24, w * 0.96 / (0.66 * len(p["word"])))
    vars_ = (f"--h:{h}px;--W:{w}px;--sb:{p.get("sb",0.05)};--bg1:{p['bg1']};--bg2:{p['bg2']};--ink:{p.get('ink','#fff')};--accent:{p['accent']};"
             f"--wordc:{p.get('wordc','rgba(255,255,255,.07)')};--dots:{p.get('dots',1)};--lw:{lw};--pw:{p.get('pw',0.2)};--hs:{hs};--ps:{p.get("ps",1) * (0.9 if w / h < 1.5 else 0.78)};--wfs:{wfs:.0f}px;--pa:{p.get("pa","9/19.5")}")
    label = {"trigger": "Starts when", "step": "Then", "result": "Result"}
    if p.get("flow"):
        nodes = "".join(
            f'<div class="node {n["kind"]}"><small>{label[n["kind"]]}</small><b>{html.escape(n["title"])}</b>'
            + ('<div class="chips">' + "".join(f"<span>{html.escape(t)}</span>" for t in n.get("tools", [])) + "</div>" if n.get("tools") else "")
            + "</div>" for n in p["flow"])
        stage = f'<div class="win"><div class="bar"><i></i><i></i><i></i><span>{html.escape(p["flowname"])}</span></div><div class="flow">{nodes}</div></div>'
    elif p.get("phones"):
        stage = '<div class="phones">' + "".join(
            f'<div class="phone"><img src="file://{P}/{s}"></div>' for s in p["phones"]) + "</div>"
    else:
        ph = f'<div class="phone"><img src="file://{P}/{p["phone"]}"></div>' if p.get("phone") else ""
        stage = (f'<div class="laptop"><div class="lid"><img src="file://{P}/{p["desktop"]}"></div>'
                 f'<div class="base"></div>{ph}</div>')
    return (f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head>'
            f'<body style="{vars_}"><div class="top"><div class="eyebrow">{html.escape(p["eyebrow"])}</div>'
            f'<h1>{p["headline"]}</h1></div><div class="word">{html.escape(p["word"])}</div>'
            f'<div class="stage">{stage}</div></body></html>')


def render(slug, w, h, suffix):
    p = PROJECTS[slug]
    f = OUT / f"{slug}-{suffix}.html"
    f.write_text(page(p, w, h))
    png = OUT / f"{slug}-{suffix}.png"
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
                    f"--window-size={w},{h}", f"--screenshot={png}", "--virtual-time-budget=3000", f"file://{f}"],
                   check=True, capture_output=True)
    return png


if __name__ == "__main__":
    slugs = sys.argv[1:] or list(PROJECTS)
    for s in slugs:
        print(render(s, 1600, 1200, "fl"), render(s, 1440, 810, "site"))
