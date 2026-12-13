(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LogLib = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function fin(x) { return typeof x === 'number' && isFinite(x); }
  function validBase(a) { return fin(a) && a > 0 && a !== 1; }
  function log(base, x) {
    if (!validBase(base)) return { ok: false, reason: 'الأساس يجب أن يكون أكبر من صفر ولا يساوي 1.' };
    if (!fin(x) || x <= 0) return { ok: false, reason: 'اللوغاريتم يُحسب لعدد موجب فقط.' };
    return { ok: true, value: Math.log(x) / Math.log(base) };
  }
  // a^x = b  ->  x
  function solveExp(a, b) {
    if (!validBase(a)) return { ok: false, reason: 'الأساس يجب أن يكون أكبر من صفر ولا يساوي 1.' };
    if (!fin(b)) return { ok: false, reason: 'الطرف b يجب أن يكون عددًا.' };
    if (b <= 0) return { ok: false, reason: 'a^x دائمًا موجب، فالمعادلة a^x = b ليس لها حل حقيقي.' };
    return { ok: true, x: Math.log(b) / Math.log(a) };
  }
  // log_a(x) = y -> x
  function antiLog(a, y) {
    if (!validBase(a)) return { ok: false, reason: 'الأساس يجب أن يكون أكبر من صفر ولا يساوي 1.' };
    if (!fin(y)) return { ok: false, reason: 'y يجب أن يكون عددًا.' };
    var x = Math.pow(a, y);
    if (!fin(x)) return { ok: false, reason: 'الناتج أكبر من أن يُعرض.' };
    return { ok: true, x: x };
  }
  // laws: returns both sides for display and check
  function laws(base, m, n, p) {
    if (!validBase(base)) return { ok: false, reason: 'الأساس يجب أن يكون أكبر من صفر ولا يساوي 1.' };
    if (!(m > 0) || !(n > 0) || !fin(m) || !fin(n)) return { ok: false, reason: 'm و n يجب أن يكونا عددين موجبين.' };
    if (!fin(p)) return { ok: false, reason: 'p يجب أن يكون عددًا.' };
    var L = function (x) { return Math.log(x) / Math.log(base); };
    return { ok: true,
      product: { left: L(m * n), right: L(m) + L(n) },
      quotient: { left: L(m / n), right: L(m) - L(n) },
      power: { left: L(Math.pow(m, p)), right: p * L(m) } };
  }
  // exponential growth/decay N = N0 * e^(k t)
  function growth(n0, k, t) {
    if (!fin(n0) || !fin(k) || !fin(t)) return { ok: false, reason: 'أدخل القيم الثلاث كأعداد.' };
    var n = n0 * Math.exp(k * t);
    var r = { ok: true, value: n };
    if (k !== 0) r.doubling = k > 0 ? Math.log(2) / k : null;
    if (k < 0) r.halfLife = Math.log(2) / -k;
    return r;
  }
  // half-life decay: N = N0 (1/2)^(t / T)
  function halfLife(n0, T, t) {
    if (!fin(n0) || !fin(T) || !fin(t)) return { ok: false, reason: 'أدخل القيم الثلاث كأعداد.' };
    if (T <= 0) return { ok: false, reason: 'عمر النصف يجب أن يكون أكبر من صفر.' };
    var n = n0 * Math.pow(0.5, t / T);
    return { ok: true, value: n, fraction: n / (n0 === 0 ? 1 : n0), k: Math.log(2) / T };
  }
  // time to fall from n0 to n1 with half-life T
  function timeToReach(n0, n1, T) {
    if (!(n0 > 0) || !(n1 > 0) || !(T > 0) || !fin(n0) || !fin(n1) || !fin(T)) return { ok: false, reason: 'القيم الثلاث يجب أن تكون أعدادًا موجبة.' };
    return { ok: true, t: T * Math.log(n0 / n1) / Math.log(2) };
  }
  function compound(P, rPct, n, years) {
    if (!(P >= 0) || !fin(rPct) || !(n >= 1) || Math.floor(n) !== n || !(years >= 0)) return { ok: false, reason: 'المبلغ الأصلي والسنوات صفر أو أكثر، وعدد المرات عدد صحيح 1 أو أكثر.' };
    var r = rPct / 100;
    var A = P * Math.pow(1 + r / n, n * years), cont = P * Math.exp(r * years);
    return { ok: true, amount: A, continuous: cont, interest: A - P };
  }
  return { log: log, solveExp: solveExp, antiLog: antiLog, laws: laws, growth: growth, halfLife: halfLife, timeToReach: timeToReach, compound: compound };
});