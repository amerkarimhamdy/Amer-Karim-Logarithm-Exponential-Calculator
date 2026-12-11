(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LogLib = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function fin(x) { return typeof x === 'number' && isFinite(x); }
  function validBase(a) { return fin(a) && a > 0 && a !== 1; }
  function log(base, x) {
    if (!validBase(base)) return { ok: false, reason: 'The base must be above 0 and not equal to 1.' };
    if (!fin(x) || x <= 0) return { ok: false, reason: 'You can only take the log of a positive number.' };
    return { ok: true, value: Math.log(x) / Math.log(base) };
  }
  // a^x = b  ->  x
  function solveExp(a, b) {
    if (!validBase(a)) return { ok: false, reason: 'The base must be above 0 and not equal to 1.' };
    if (!fin(b)) return { ok: false, reason: 'b must be a number.' };
    if (b <= 0) return { ok: false, reason: 'a^x is always positive, so a^x = ' + b + ' has no real solution.' };
    return { ok: true, x: Math.log(b) / Math.log(a) };
  }
  // log_a(x) = y -> x
  function antiLog(a, y) {
    if (!validBase(a)) return { ok: false, reason: 'The base must be above 0 and not equal to 1.' };
    if (!fin(y)) return { ok: false, reason: 'y must be a number.' };
    var x = Math.pow(a, y);
    if (!fin(x)) return { ok: false, reason: 'The result is too large to show.' };
    return { ok: true, x: x };
  }
  // laws: returns both sides for display and check
  function laws(base, m, n, p) {
    if (!validBase(base)) return { ok: false, reason: 'The base must be above 0 and not equal to 1.' };
    if (!(m > 0) || !(n > 0) || !fin(m) || !fin(n)) return { ok: false, reason: 'm and n must be positive numbers.' };
    if (!fin(p)) return { ok: false, reason: 'p must be a number.' };
    var L = function (x) { return Math.log(x) / Math.log(base); };
    return { ok: true,
      product: { left: L(m * n), right: L(m) + L(n) },
      quotient: { left: L(m / n), right: L(m) - L(n) },
      power: { left: L(Math.pow(m, p)), right: p * L(m) } };
  }
  // exponential growth/decay N = N0 * e^(k t)
  function growth(n0, k, t) {
    if (!fin(n0) || !fin(k) || !fin(t)) return { ok: false, reason: 'Enter all three values as numbers.' };
    var n = n0 * Math.exp(k * t);
    var r = { ok: true, value: n };
    if (k !== 0) r.doubling = k > 0 ? Math.log(2) / k : null;
    if (k < 0) r.halfLife = Math.log(2) / -k;
    return r;
  }
  // half-life decay: N = N0 (1/2)^(t / T)
  function halfLife(n0, T, t) {
    if (!fin(n0) || !fin(T) || !fin(t)) return { ok: false, reason: 'Enter all three values as numbers.' };
    if (T <= 0) return { ok: false, reason: 'The half-life must be above 0.' };
    var n = n0 * Math.pow(0.5, t / T);
    return { ok: true, value: n, fraction: n / (n0 === 0 ? 1 : n0), k: Math.log(2) / T };
  }
  // time to fall from n0 to n1 with half-life T
  function timeToReach(n0, n1, T) {
    if (!(n0 > 0) || !(n1 > 0) || !(T > 0) || !fin(n0) || !fin(n1) || !fin(T)) return { ok: false, reason: 'All three values must be positive numbers.' };
    return { ok: true, t: T * Math.log(n0 / n1) / Math.log(2) };
  }
  function compound(P, rPct, n, years) {
    if (!(P >= 0) || !fin(rPct) || !(n >= 1) || Math.floor(n) !== n || !(years >= 0)) return { ok: false, reason: 'P and years must be 0 or more, and n a whole number of 1 or more.' };
    var r = rPct / 100;
    var A = P * Math.pow(1 + r / n, n * years), cont = P * Math.exp(r * years);
    return { ok: true, amount: A, continuous: cont, interest: A - P };
  }
  return { log: log, solveExp: solveExp, antiLog: antiLog, laws: laws, growth: growth, halfLife: halfLife, timeToReach: timeToReach, compound: compound };
});
