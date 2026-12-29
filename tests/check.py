"""Static validation, safety of example configurations, and contrast calculation."""
import json,re
from pathlib import Path
import yaml
ROOT=Path(__file__).resolve().parents[1]
class UniqueLoader(yaml.SafeLoader):pass
def unique_mapping(loader,node,deep=False):
    result={}
    for k,v in node.value:
        key=loader.construct_object(k,deep=deep)
        if key in result:raise ValueError(f"Duplicate key: {key}")
        result[key]=loader.construct_object(v,deep=deep)
    return result
UniqueLoader.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG,unique_mapping)
def read(p):return yaml.load((ROOT/p).read_text(),Loader=UniqueLoader)
theme=read("themes/maison.yaml")["Maison"]
assert theme["accent-color"]=="#F5C267"
assert theme["maison-control-on"]=="#d7a553" and theme["maison-control-off"]=="#8a735c"
assert theme["ha-card-border-radius"]=="22px"
assert theme["ha-view-sections-column-gap"]=="14px"
assert all(isinstance(v,str) for v in theme.values())
assert json.loads((ROOT/"hacs.json").read_text())["name"]=="Maison"
main=read("dashboards/starter.yaml")["views"][0]
detail=read("dashboards/detail-layouts.yaml")["views"]
panel=read("dashboards/maison.yaml")["views"][0]
assert [v["max_columns"] for v in [main,*detail]]==[3,2,1,3]
assert [len(v["sections"]) for v in [main,*detail]]==[3,2,1,3]
assert all(v["theme"]=="Maison" for v in [main,*detail,panel])
assert panel["type"]=="panel" and len(panel["cards"])==1
layout=panel["cards"][0]
assert layout["layout"]=="bento"
assert layout["type"]=="custom:maison-layout"
assert [len(c) for c in layout["columns"]]==[2,2,2]
assert [c[0]["content"].splitlines()[0] for c in layout["columns"]]==["## Thermostat & weather","## Music","## Vehicle"]
assert json.loads((ROOT/"tests/demo-config.json").read_text())==layout
allowed={"heading":{"type","heading","heading_style","icon"},"clock":{"type","clock_size","time_format","date_format","no_background","grid_options"},"markdown":{"type","content","grid_options"}}
cards=[c for v in [main,*detail] for s in v["sections"] for c in s["cards"]]+[c for col in layout["columns"] for c in col]
assert layout["header_cards"]==[{"type":"custom:maison-scene-rail","initial":"evening"}]
for card in cards:
    assert card["type"] in allowed and set(card)<=allowed[card["type"]]
    if "grid_options" in card:
        g=card["grid_options"];assert set(g)=={"columns","rows"} and g["columns"] in (4,6,12) and g["rows"] in ("auto",2)
    if "content" in card:
        assert not re.search(r"\{\{|\{%|https?://|\b(?:sensor|light|switch|climate|media_player|script|notify|cover)\.[a-z0-9_]+",card["content"])
js=(ROOT/"www/maison-layout.js").read_text()
for forbidden in ("callService","callWS(","fetch(",".states[","localStorage","window.location","notify."):
    assert forbidden not in js,forbidden
assert (ROOT/"www/dm-sans.woff2").read_bytes()[:4]==b"wOF2"
assert "SIL OPEN FONT LICENSE" in (ROOT/"licenses/DM-Sans-OFL.txt").read_text()
def lum(h):
    x=[v/255 for v in bytes.fromhex(h.lstrip("#"))]
    return sum(a*b for a,b in zip([v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in x],(.2126,.7152,.0722)))
def ratio(a,b):
    x,y=sorted((lum(a),lum(b)));return (y+.05)/(x+.05)
for ink in ("#fff8ea","#fff2df"):
    print(f"Original shell contrast {ink}: {ratio(ink,'#cab291'):.2f}:1 (light surface; not AA for normal text)")
    accessible=ratio(ink,"#69503c")
    print(f"High-contrast shell {ink}: {accessible:.2f}:1")
    assert accessible>=4.5
print("YAML, native templates, custom layout, example safety, font license and high-contrast checks passed.")
