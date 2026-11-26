import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const url = process.env.FIRM_URL ?? "http://127.0.0.1:3000/q/northline";
const command = process.platform === "win32" ? "kane-cli.cmd" : "kane-cli";
const args = [
  "testmd",
  "run",
  "tests/client_slip_test.md",
  "--agent",
  "--headless",
  "--url",
  url,
];

const outDir = path.join(process.cwd(), ".firm");
await mkdir(outDir, { recursive: true });
const ndjsonPath = path.join(outDir, "last-run.ndjson");
const reportPath = path.join(outDir, "last-run.md");

const child = spawn(command, args, { shell: process.platform === "win32" });
let stdout = "";
child.stdout.on("data", (chunk) => {
  stdout += chunk.toString();
  process.stdout.write(chunk);
});
child.stderr.on("data", (chunk) => {
  process.stderr.write(chunk);
});

const exitCode = await new Promise((resolve) => {
  child.on("close", resolve);
});

await writeFile(ndjsonPath, stdout, "utf8");

const events = stdout
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean)
  .flatMap((line) => {
    try {
      return [JSON.parse(line)];
    } catch {
      return [];
    }
  });

const done = [...events].reverse().find((event) => event.type === "test_md_done");
const ended = [...events].reverse().find((event) => event.type === "run_end");
const failedSteps = events.filter((event) => event.status === "failed" || event.type === "test_md_step_end" && event.status === "failed");
const status = done?.overall_status ?? ended?.status ?? "did-not-start";

const lines = [
  "# Kane run",
  "",
  `status: ${status}`,
  `exit: ${exitCode}`,
  `url: ${url}`,
  done?.overall_status ? `overall_status: ${done.overall_status}` : "",
  ended?.reason ? `reason: ${ended.reason}` : "",
  ended?.summary ? `summary: ${ended.summary}` : "",
  "",
  "## Failed steps",
  "",
  failedSteps.length
    ? failedSteps.map((step) => `- ${step.remark ?? step.step ?? "failed"}`).join("\n")
    : "- none",
  "",
];

if (status !== "passed") {
  lines.push(
    "## What to change",
    "",
    "The client page must render the accepted snapshot from quote.accepted, not the live draft in quote.lines.",
    "clientSlip in lib/slip.ts is the only place that choice is made.",
    "Leave FIRM_LEAK unset. A value of 1 is the planted bug: it serves the draft after acceptance, so Rush weekend and $5,100 show up on the client link.",
    "",
  );
}

await writeFile(reportPath, lines.filter((line) => line !== "").join("\n") + "\n", "utf8");
console.log(`\nWrote ${reportPath}`);
process.exit(status === "passed" ? 0 : Number(exitCode) || 1);
