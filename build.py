# -*- coding: utf-8 -*-
"""把 data_src/*.py 里的 PAPER 汇总成 site/data/papers.js"""
import os, glob, json, importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "data_src")
OUT = os.path.join(HERE, "data", "papers.js")

papers = []
for f in sorted(glob.glob(os.path.join(SRC, "*.py"))):
    spec = importlib.util.spec_from_file_location("m_" + os.path.basename(f)[:-3], f)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    p = m.PAPER
    # 统计
    n = sum(len(s["questions"]) for s in p["sections"])
    total = sum(s.get("score", 0) * len(s["questions"]) for s in p["sections"])
    p["count"] = n
    p["totalScore"] = total
    for s in p["sections"]:
        for i, q in enumerate(s["questions"], 1):
            q["id"] = f'{p["id"]}.{p["sections"].index(s)}.{i}'
    papers.append(p)

papers.sort(key=lambda x: x["year"], reverse=True)
papers.sort(key=lambda x: 0 if x["kind"] == "练习题" else 1)  # 练习题排最前
js = "window.PAPERS = " + json.dumps(papers, ensure_ascii=False, indent=1) + ";\n"
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w", encoding="utf-8").write(js)
print(f"{len(papers)} 套卷，{sum(p['count'] for p in papers)} 题，输出 {OUT} ({len(js)/1024:.1f} KB)")
for p in papers:
    print(f"  {p['id']:12s} {p['count']:3d}题  {p['totalScore']:5.1f}分  {p['title']}")
