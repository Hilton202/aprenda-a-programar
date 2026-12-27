#!/usr/bin/env python3
"""Monta app.html único: shell + React UMD inline (MIT) + conteúdo + motor."""
import pathlib

base = pathlib.Path("/tmp")
out = pathlib.Path.home() / "workspace/aprenda-a-programar-desktop/app.html"

shell = (base / "shell-head.html").read_text(encoding="utf-8")
react = pathlib.Path("/tmp/reactumd/node_modules/react/umd/react.production.min.js").read_text(encoding="utf-8")
react_dom = pathlib.Path("/tmp/reactumd/node_modules/react-dom/umd/react-dom.production.min.js").read_text(encoding="utf-8")
# segurança: nenhum </script> dentro dos bundles
assert "</script" not in react and "</script" not in react_dom

parts = [shell]
parts.append("<!-- React 18.3.1 + ReactDOM (UMD production) embutidos para funcionar offline. Licença MIT, Copyright (c) Meta Platforms, Inc. and affiliates. -->\n")
parts.append("<script>\n" + react + "\n</script>\n")
parts.append("<script>\n" + react_dom + "\n</script>\n")
parts.append("<script>\n")
for name in ["content-prog12.js", "content-prog34.js", "content-hacker.js",
             "engine1.js", "engine2.js", "engine3.js"]:
    code = (base / name).read_text(encoding="utf-8")
    assert "</script" not in code, name
    parts.append("/* ===== " + name + " ===== */\n" + code + "\n")
parts.append("</script>\n</body>\n</html>\n")

html = "".join(parts)
out.write_text(html, encoding="utf-8")
print(f"app.html: {len(html.encode('utf-8'))} bytes -> {out}")
