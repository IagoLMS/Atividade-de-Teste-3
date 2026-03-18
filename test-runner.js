let passed = 0, failed = 0, total = 0;
const results = [];
let _beforeEach = null;

function expect(received) {
  return {
    toBe(expected) {
      if (received !== expected)
        throw new Error(`Esperado: ${JSON.stringify(expected)}, Recebido: ${JSON.stringify(received)}`);
    },
    toEqual(expected) {
      if (JSON.stringify(received) !== JSON.stringify(expected))
        throw new Error(`Esperado: ${JSON.stringify(expected)}, Recebido: ${JSON.stringify(received)}`);
    },
    toBeTruthy() {
      if (!received) throw new Error(`Esperado truthy, Recebido: ${JSON.stringify(received)}`);
    },
    toBeFalsy() {
      if (received) throw new Error(`Esperado falsy, Recebido: ${JSON.stringify(received)}`);
    },
    toContain(item) {
      if (!(typeof received === "string" ? received.includes(item) : Array.from(received).includes(item)))
        throw new Error(`Esperado que contenha "${item}", Recebido: ${JSON.stringify(received)}`);
    },
    toHaveLength(len) {
      if (received.length !== len)
        throw new Error(`Esperado length ${len}, Recebido: ${received.length}`);
    },
    toBeGreaterThan(n) {
      if (received <= n) throw new Error(`Esperado > ${n}, Recebido: ${received}`);
    },
  };
}

let currentGroup = "";

function describe(label, fn) {
  const saved = _beforeEach;
  _beforeEach = null;
  currentGroup = label;
  console.log(`\n  📂 ${label}`);
  fn();
  _beforeEach = saved;
}

function beforeEach(fn) { _beforeEach = fn; }

function it(label, fn) {
  total++;
  try {
    if (_beforeEach) _beforeEach();
    fn();
    console.log(`    ✅ ${label}`);
    results.push({ status: "PASS", group: currentGroup, label });
    passed++;
  } catch (err) {
    console.log(`    ❌ ${label}`);
    console.log(`       ↳ ${err.message}`);
    results.push({ status: "FAIL", group: currentGroup, label, error: err.message });
    failed++;
  }
}

module.exports = { describe, it, expect, beforeEach,
  getResults: () => results, getSummary: () => ({ passed, failed, total }) };
