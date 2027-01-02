/* Which trailer a script is working on: a folder here with a trailer.json ({ file, title, artist, speed, shown }), named
   by --trailer. Its working files are in out/<trailer>/, which is never committed. (voice.py has the same for Python.) */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export function trailer(argv = process.argv){
  const name = argv.includes("--trailer") ? argv[argv.indexOf("--trailer") + 1] : "", conf = path.join(here, name, "trailer.json");
  if (!name || !fs.existsSync(conf)) {
    console.error("which trailer? --trailer " + fs.readdirSync(here).filter((d) => fs.existsSync(path.join(here, d, "trailer.json"))).join(" | "));
    process.exit(1);
  }
  return { name, dir: path.join(here, name), out: path.join(here, "out", name), conf: JSON.parse(fs.readFileSync(conf, "utf8")) };
}
