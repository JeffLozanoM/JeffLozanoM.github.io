// Uso: node herramientas/cifrar.mjs /ruta/privada/estudiantes.json
// Lee la lista privada de estudiantes (nunca se sube al repositorio) y escribe
// una carpeta cifrada por estudiante en datos/<id>.json. Sin el código no se puede leer.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { webcrypto as c, randomBytes } from "node:crypto";
const src = process.argv[2];
if (!src) { console.error("Falta la ruta del archivo privado."); process.exit(1); }
const norm = s => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
const b64 = u => Buffer.from(u).toString("base64");
const IT = 250000;
const out = new URL("../datos/", import.meta.url);
mkdirSync(out, { recursive: true });
const keep = new Set();
for (const st of JSON.parse(readFileSync(src, "utf8")).estudiantes) {
  const code = norm(st.codigo);
  if (code.length !== 12) throw new Error("Código inválido para " + st.datos.name);
  const id = Buffer.from(await c.subtle.digest("SHA-256", new TextEncoder().encode("jm|" + code))).toString("hex").slice(0, 24);
  const salt = randomBytes(16), iv = randomBytes(12);
  const base = await c.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
  const key = await c.subtle.deriveKey({ name: "PBKDF2", salt, iterations: IT, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const ct = await c.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(st.datos)));
  writeFileSync(new URL(id + ".json", out), JSON.stringify({ v: 1, it: IT, s: b64(salt), i: b64(iv), d: b64(new Uint8Array(ct)) }));
  keep.add(id + ".json");
  console.log("OK", st.datos.name);
}
for (const f of readdirSync(out)) if (f.endsWith(".json") && !keep.has(f)) { unlinkSync(new URL(f, out)); console.log("Eliminado", f); }
