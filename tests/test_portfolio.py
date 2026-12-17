"""Integrity, i18n parity, and Headless Chromium verification for Juanwar89.github.io portfolio."""

from __future__ import annotations

import functools
import http.server
import json
import re
import shutil
import socketserver
import subprocess
import tempfile
import threading
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def find_chromium_binary() -> str | None:
    for cmd in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "msedge"):
        found = shutil.which(cmd)
        if found:
            return found
    candidates = [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    ]
    for path in candidates:
        if Path(path).is_file():
            return path
    return None


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: object) -> None:  # noqa: A002
        return


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


RUNNER_JS = r"""
(async function () {
  const report = { ok: false, errors: [] };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  try {
    await wait(120);
    if (document.querySelectorAll("#servicesGrid .service-card").length !== 3) {
      report.errors.push("Expected 3 services");
    }
    if (document.querySelectorAll("#projectsGrid .project-card").length !== 8) {
      report.errors.push("Expected 8 projects");
    }
    if (!document.getElementById("projectsGrid").textContent.includes("ContextRelay")) {
      report.errors.push("Missing ContextRelay card");
    }
    if (!document.getElementById("projectsGrid").textContent.includes("TabLens MCP")) {
      report.errors.push("Missing TabLens MCP card");
    }
    if (!document.getElementById("projectsGrid").textContent.includes("PromptMask")) {
      report.errors.push("Missing PromptMask card");
    }
    if (!document.getElementById("projectsGrid").textContent.includes("Invoice2Sheet")) {
      report.errors.push("Missing Invoice2Sheet card");
    }
    if (!document.getElementById("projectsGrid").textContent.includes("ThreadDock")) {
      report.errors.push("Missing ThreadDock card");
    }
    if (!document.getElementById("projectsGrid").textContent.includes("MesaLista")) {
      report.errors.push("Missing MesaLista card");
    }
    // Switch to Spanish
    document.getElementById("langToggleBtn").click();
    await wait(40);
    if (document.documentElement.lang !== "es") {
      report.errors.push("Language did not toggle to es");
    }
    document.getElementById("briefDetails").value = "Extraer 100 facturas PDF a Excel";
    const brief = window.PortfolioApp.buildBriefText();
    if (!brief.includes("Extraer 100 facturas PDF a Excel")) {
      report.errors.push("Brief builder failed");
    }
    report.ok = report.errors.length === 0;
  } catch (err) {
    report.errors.push(String(err));
  }
  const pre = document.createElement("pre");
  pre.id = "pfReport";
  pre.textContent = JSON.stringify(report);
  document.body.appendChild(pre);
})();
"""


class PortfolioTestCase(unittest.TestCase):
    def test_security_and_i18n_parity(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIsNone(re.search(r"<script(?![^>]*\bsrc=)[^>]*>", html, re.I))
        self.assertIsNone(re.search(r"\son[a-z]+\s*=", html, re.I))
        self.assertIsNone(re.search(r"\sstyle\s*=", html, re.I))

        js_src = (ROOT / "assets" / "app.js").read_text(encoding="utf-8")
        for bad in ("innerHTML", "outerHTML", "insertAdjacentHTML", "document.write(", "eval(", "new Function("):
            self.assertNotIn(bad, js_src)

        en_block = re.search(r"\ben:\s*\{(.*?)\n\s*\},\s*\n\s*es:", js_src, re.S)
        es_block = re.search(r"\bes:\s*\{(.*?)\n\s*\}\s*\n\s*\};", js_src, re.S)
        self.assertIsNotNone(en_block)
        self.assertIsNotNone(es_block)
        en_keys = set(re.findall(r"^\s*([A-Za-z0-9_]+)\s*:", en_block.group(1), re.M))
        es_keys = set(re.findall(r"^\s*([A-Za-z0-9_]+)\s*:", es_block.group(1), re.M))
        self.assertEqual(en_keys, es_keys)

    def test_headless_chromium_portfolio(self) -> None:
        browser = find_chromium_binary()
        if not browser:
            self.skipTest("Chrome/Edge not installed")

        with tempfile.TemporaryDirectory() as tmp:
            work = Path(tmp)
            shutil.copytree(ROOT / "assets", work / "assets")
            (work / "_runner.js").write_text(RUNNER_JS, encoding="utf-8")
            idx = (ROOT / "index.html").read_text(encoding="utf-8")
            (work / "index_e2e.html").write_text(
                idx.replace("</body>", '  <script src="./_runner.js"></script>\n</body>'),
                encoding="utf-8",
            )
            handler = functools.partial(QuietHandler, directory=str(work))
            httpd = ReusableTCPServer(("127.0.0.1", 0), handler)
            port = httpd.server_address[1]
            t = threading.Thread(target=httpd.serve_forever, daemon=True)
            t.start()
            try:
                with tempfile.TemporaryDirectory() as prof:
                    dom = subprocess.check_output(
                        [
                            browser,
                            "--headless=new",
                            "--no-sandbox",
                            "--disable-dev-shm-usage",
                            "--disable-gpu",
                            "--no-first-run",
                            f"--user-data-dir={prof}",
                            "--virtual-time-budget=3500",
                            "--dump-dom",
                            f"http://127.0.0.1:{port}/index_e2e.html",
                        ],
                        text=True,
                        encoding="utf-8",
                        errors="replace",
                        timeout=25,
                    )
                m = re.search(r'<pre id="pfReport">(.*?)</pre>', dom, re.S)
                self.assertIsNotNone(m)
                raw = m.group(1).replace("&quot;", '"').replace("&amp;", "&")
                rep = json.loads(raw)
                self.assertTrue(rep["ok"], f"Portfolio E2E errors: {rep}")
            finally:
                httpd.shutdown()
                httpd.server_close()


if __name__ == "__main__":
    unittest.main()
