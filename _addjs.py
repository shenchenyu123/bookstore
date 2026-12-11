# -*- coding: utf-8 -*-
"""把 main.js 引入所有页面（在 </body> 前），并给时间区域加 id。"""
import io
import os
import re

ROOT = r"C:\Users\ASUA\Desktop\bookstore"
PAGES = ["index.html", "cart.html", "contact.html", "category.html",
         "ebook.html", "about.html", "details.html", "read.html"]

TAG = '    <script src="js/main.js"></script>\n'

for name in PAGES:
    path = os.path.join(ROOT, name)
    s = io.open(path, encoding="utf-8").read()

    # 首页的日期时间容器（导航菜单右侧）
    if name == "index.html":
        if 'id="date-time"' not in s:
            s = s.replace(
                '<nav id="main-nav" class="center">',
                '<div id="date-time"></div>\n            <nav id="main-nav" class="center">',
                1)

    if "js/main.js" not in s:
        s = s.replace("</body>", TAG + "</body>")

    io.open(path, "w", encoding="utf-8", newline="\n").write(s)
    print(name, "ok")
