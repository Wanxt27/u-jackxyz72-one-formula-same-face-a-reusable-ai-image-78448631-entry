import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const anchor =
  "Mira Vale,34,heart face,wide cheeks,narrow chin,amber eyes 1-apart,thick straight brows,long nose,small lips,L mole,olive pored skin,black bob";

const lines = [
  "A=block in1-3;paste A+S verbatim,swap[]only.",
  "S=35mm photo,grain,#14424A/#F2E6CF/#B44A2B only;soft key L45°3200K,cool fill,rim R,shadow",
  "T=A+S+[POSE=¾,gaze lens]+[WEAR=trench,red scarf]+[CAM=85mm f/2.8]+[SCENE=] neg:lookalike,age/mole/hair shift,filter,new colors,hard light,extra fingers.Same seed/model,ref.8;new face=swap A,keep S.",
  `1 ${anchor}+S,rain alley,key`,
  `2 ${anchor}+S,train window,map`,
  `3 ${anchor}+S,night market,laugh,steam`,
  "CHECK:mole/eyes/brows/nose/lips=hero;age/hair same;key L3200K,shadow R;3 hexes only,no creep;pores/grain;5 fingers,no text.Fail=regen same seed,ref up,trim SCENE.",
];

const text = lines.join("\n");
const chars = [...text].length;
if (chars < 1 || chars > 1000 || text.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars`);
}
if (Buffer.from(text, "utf8").toString("utf8") !== text) {
  throw new Error("entry is not valid UTF-8 round-trip text");
}
// The lock only holds if the identical face block survives all three scenes.
if (text.split(anchor).length - 1 !== 3) {
  throw new Error("anchor block must appear verbatim in exactly three scenes");
}
for (const required of ["[POSE=", "[WEAR=", "[CAM=", "[SCENE=", "3200K", "CHECK:", "no creep"]) {
  if (!text.includes(required)) throw new Error(`missing formula part: ${required}`);
}
const scenes = lines.slice(3, 6).map((line) => line.slice(line.indexOf("+S,") + 3));
if (new Set(scenes).size !== 3) throw new Error("three scenes must differ");

const outDir = process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
