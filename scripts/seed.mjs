import { copyFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
await copyFile(path.join(root, "data", "seed.json"), path.join(root, "data", "quote.json"));
console.log("Restored data/quote.json from the synthetic seed.");
