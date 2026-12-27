"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

// app.html fica embutido no .exe (snapshot do pkg) ou ao lado do server.js
const candidatos = [
  path.join(__dirname, "app.html"),
  path.join(path.dirname(process.execPath), "app.html"),
];
let html = null;
for (const c of candidatos) {
  try { html = fs.readFileSync(c); break; } catch (e) { /* tenta o próximo */ }
}
if (!html) {
  console.error("Erro: app.html não encontrado.");
  process.exit(1);
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(0, "127.0.0.1", () => {
  const porta = server.address().port;
  const url = "http://127.0.0.1:" + porta + "/";
  console.log("");
  console.log("  🚀 Aprenda a Programar do Zero está rodando!");
  console.log("  Abrindo no seu navegador: " + url);
  console.log("");
  console.log("  Para fechar o app, feche esta janela.");
  console.log("  Seu progresso fica salvo neste computador.");
  if (process.env.SEM_ABRIR !== "1") {
    if (process.platform === "win32") exec('start "" "' + url + '"');
    else if (process.platform === "darwin") exec('open "' + url + '"');
    else exec('xdg-open "' + url + '"');
  }
});
