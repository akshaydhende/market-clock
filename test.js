// node test.js <truth.json> : compare every session with the exchange_calendars library
const { MARKETS, currentSession, statusOf } = require("./markets.js"), assert = require("assert");
const truth = JSON.parse(require("fs").readFileSync(process.argv[2])); let n = 0;
for (const m of MARKETS) {
  let t = Date.parse("2026-12-17T22:30:00Z"); if (m.id === "XNZE") t = truth[m.id][0][0] - 1;
  for (const [o, c] of truth[m.id]) {
    if (m.id === "XSES") t = o - 1;
    const s = currentSession(m, t);
    assert.deepStrictEqual([s.open, s.close], [o, c], m.id + " " + s.key + " vs " + new Date(o).toISOString());
    assert.equal(statusOf(m, o - 1000).state, "soon"); assert.equal(statusOf(m, o).state, "open");
    assert.equal(statusOf(m, o - 3601e3).state, "closed"); assert.notEqual(statusOf(m, c).state, "open");
    t = c; n++;
  }
}
const T = MARKETS.find(m => m.name === "Tokyo");
assert.equal(statusOf(T, Date.parse("2026-12-21T03:00:00Z")).state, "lunch");
console.log(n + " sessions match");
