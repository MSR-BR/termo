import test from "node:test";
import assert from "node:assert/strict";
import "../assets/vdw-maxwell.js";

const { maxwellCoexistence, reducedPressure } = globalThis.TermoVdwMaxwell;

test("o patamar em t = 0,90 reproduz o exemplo canônico do capítulo", () => {
  const result = maxwellCoexistence(0.9);
  assert.ok(result);
  assert.ok(Math.abs(result.pressure - 0.647) < 0.001);
  assert.ok(Math.abs(result.liquid - 0.6034) < 0.001);
  assert.ok(Math.abs(result.vapor - 2.3488) < 0.001);
  assert.ok(Math.abs(result.signedArea) < 1e-8);
  assert.ok(Math.abs(reducedPressure(result.liquid, 0.9) - result.pressure) < 1e-8);
  assert.ok(Math.abs(reducedPressure(result.vapor, 0.9) - result.pressure) < 1e-8);
});

test("o patamar só existe abaixo da temperatura crítica", () => {
  assert.equal(maxwellCoexistence(1), null);
  assert.equal(maxwellCoexistence(1.1), null);
  for (const t of [0.85, 0.95, 0.99]) {
    const result = maxwellCoexistence(t);
    assert.ok(result && result.liquid < 1 && result.vapor > 1);
    assert.ok(Math.abs(result.signedArea) < 1e-8);
  }
});
