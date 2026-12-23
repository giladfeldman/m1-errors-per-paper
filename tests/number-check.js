// Checks the page against the README number check. Usage: node tests/number-check.js
const fs = require("fs"), vm = require("vm"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const sim = scripts.find(s => s.includes("const SIM")), page = scripts.find(s => s.includes("DO NOT EDIT BELOW THIS LINE"));
let failed = 0;
const check = (name, got, want) => { const ok = got === want; if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${got}${ok ? "" : ` (expected ${want})`}`); };
check("the page contains the simulation", Boolean(sim && page), true);
check("no loopback address on the page", /127\.0\.0\.1|localhost/.test(html), false);
if (sim && page) {
  const ctx = vm.createContext({ URLSearchParams });
  // run the helpers without the final setup() call, which needs a browser
  vm.runInContext(page.replace(/^\s*setup\(\);\s*$/m, "") + "\n" + sim.replace("const SIM", "var SIM"), ctx);
  const SIM = ctx.SIM, start = Object.fromEntries(SIM.inputs.map(i => [i.id, i.value]));
  const cards = p => SIM.calculate({ ...start, ...p }).cards.map(c => c.value).join(" / ");
  check("start values", cards({}), "45.5% / 0.6 / about 55 of 100");
  check("k = 1", cards({ k: 1 }), "2.0% / 0.02 / about 98 of 100");
  check("k = 100, papers = 500", cards({ k: 100, papers: 500 }), "86.7% / 2 / about 66 of 500");
  check("e = 1.5, k = 70", cards({ e: 1.5, k: 70 }), "65.3% / 1.05 / about 35 of 100");
  check("e = 0.1, k = 1", cards({ e: 0.1, k: 1 }), "0.1% / 0.001 / about 100 of 100");
  // a preset must give its README row whatever the sliders showed before
  const after = name => cards({ e: 9, k: 100, papers: 500, ...SIM.presets.find(p => p.name === name).values });
  check("Careful field preset", after("Careful field"), "14.0% / 0.15 / about 86 of 100");
  check("Sloppy preset", after("Sloppy"), "78.5% / 1.5 / about 21 of 100");
  for (const step of [0, -1]) { let msg = "no error"; try { vm.runInContext(`range(1, 3, ${step})`, ctx, { timeout: 500 }); } catch (e) { msg = /step above 0/.test(e.message) ? "refused" : e.message; } check(`range() with step ${step}`, msg, "refused"); }
}
process.exit(failed ? 1 : 0);
