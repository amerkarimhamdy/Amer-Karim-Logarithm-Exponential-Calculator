import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const L = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("logarithms in any base", () => {
  close(L.log(10, 1000).value, 3, 1e-12, "log base 10 of 1000");
  close(L.log(2, 1024).value, 10, 1e-12, "log base 2 of 1024");
  close(L.log(3, 81).value, 4, 1e-12, "log base 3 of 81");
  close(L.log(Math.E, Math.E).value, 1, 1e-12, "natural log");
  assert.equal(L.log(10, 0).ok, false, "log of zero");
  assert.equal(L.log(10, -5).ok, false, "log of a negative");
  assert.equal(L.log(0, 5).ok, false, "base zero");
  assert.equal(L.log(1, 5).ok, false, "base one");
  assert.equal(L.log(-2, 5).ok, false, "negative base");
});

test("solving a^x = b", () => {
  close(L.solveExp(2, 8).x, 3, 1e-12, "2^x = 8");
  close(L.solveExp(10, 100).x, 2, 1e-12, "10^x = 100");
  close(L.solveExp(2, 10).x, Math.log2(10), 1e-12, "2^x = 10");
  assert.equal(L.solveExp(2, -4).ok, false, "no real solution for a negative right side");
  assert.equal(L.solveExp(2, 0).ok, false, "a^x is never zero");
  assert.equal(L.solveExp(1, 5).ok, false, "base one");
});

test("antilog", () => {
  close(L.antiLog(10, 3).x, 1000, 1e-9, "10^3");
  close(L.antiLog(2, 10).x, 1024, 1e-9, "2^10");
  close(L.antiLog(Math.E, 0).x, 1, 1e-12, "e^0");
  assert.equal(L.antiLog(10, 1000).ok, false, "too large to show");
});

test("the laws of logarithms hold for the numbers the page shows", () => {
  const r = L.laws(10, 100, 1000, 2);
  assert.equal(r.ok, true);
  close(r.product.left, r.product.right, 1e-12, "log(mn) = log m + log n");
  close(r.quotient.left, r.quotient.right, 1e-12, "log(m/n) = log m - log n");
  close(r.power.left, r.power.right, 1e-12, "log(m^p) = p log m");
  close(r.product.left, 5, 1e-12, "log(100000) = 5");
  assert.equal(L.laws(10, -1, 5, 2).ok, false, "negative m refused");
  assert.equal(L.laws(1, 5, 5, 2).ok, false, "base one refused");
});

test("exponential growth and decay", () => {
  const g = L.growth(100, 0.05, 10);
  close(g.value, 100 * Math.exp(0.5), 1e-9, "N = N0 e^(kt)");
  close(g.doubling, Math.log(2) / 0.05, 1e-9, "doubling time");
  assert.equal(g.halfLife, undefined, "no half life when growing");
  const d = L.growth(100, -0.05, 10);
  close(d.value, 100 * Math.exp(-0.5), 1e-9, "decay");
  close(d.halfLife, Math.log(2) / 0.05, 1e-9, "half life from the rate");
});

test("half life decay and the time to reach a level", () => {
  close(L.halfLife(80, 5, 5).value, 40, 1e-12, "one half life");
  close(L.halfLife(80, 5, 15).value, 10, 1e-12, "three half lives");
  close(L.halfLife(80, 5, 0).value, 80, 1e-12, "no time");
  close(L.timeToReach(80, 10, 5).t, 15, 1e-9, "80 down to 10 with T = 5");
  close(L.timeToReach(100, 50, 7).t, 7, 1e-9, "one half life takes T");
  assert.equal(L.halfLife(80, 0, 5).ok, false, "zero half life refused");
  assert.equal(L.timeToReach(0, 10, 5).ok, false, "zero starting amount refused");
});

test("compound interest, and the continuous limit above it", () => {
  const c = L.compound(1000, 10, 1, 2);
  close(c.amount, 1210, 1e-9, "10 percent for 2 years compounded yearly");
  close(c.interest, 210, 1e-9, "interest earned");
  close(c.continuous, 1000 * Math.exp(0.2), 1e-9, "continuous compounding");
  const monthly = L.compound(1000, 10, 12, 2);
  assert.ok(monthly.amount > 1210 && monthly.amount < monthly.continuous, "more frequent compounding sits between yearly and continuous");
  assert.equal(L.compound(1000, 10, 0, 2).ok, false, "zero compounding periods refused");
  assert.equal(L.compound(1000, 10, 1.5, 2).ok, false, "fractional compounding periods refused");
});

test("log and antilog undo each other over 200 seeded cases", () => {
  let seed = 505;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 200; i += 1) {
    const base = 1.5 + rnd() * 8;
    const x = 0.1 + rnd() * 100;
    const lg = L.log(base, x);
    assert.equal(lg.ok, true);
    const back = L.antiLog(base, lg.value);
    close(back.x, x, 1e-9, "antilog of the log");
    const solved = L.solveExp(base, x);
    close(solved.x, lg.value, 1e-12, "solving a^x = b is the same as a logarithm");
  }
});

test("the laws hold numerically over 200 seeded triples", () => {
  let seed = 606;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 200; i += 1) {
    const base = 2 + rnd() * 8;
    const m = 0.1 + rnd() * 50;
    const n = 0.1 + rnd() * 50;
    const p = Math.round((rnd() * 6 - 3) * 10) / 10;
    const r = L.laws(base, m, n, p);
    assert.equal(r.ok, true);
    close(r.product.left, r.product.right, 1e-9, "product law");
    close(r.quotient.left, r.quotient.right, 1e-9, "quotient law");
    close(r.power.left, r.power.right, 1e-9, "power law");
  }
});
