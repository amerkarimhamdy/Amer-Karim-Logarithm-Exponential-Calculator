# Amer Karim - Logarithms and Exponentials

The Thanawiya logarithm and exponential chapter as a working page: a logarithm in any base, solving
a^x = b, the antilog, the three laws of logarithms with both sides shown, exponential growth and decay,
half life, the time to reach a level, and compound interest with the continuous limit beside it. Every
number on the page comes from `lib.js`, the file the test suite runs.

Built by **Amer Karim**.

- Live page: https://amerkarimhamdy.github.io/Amer-Karim-Logarithm-Exponential-Calculator/
- Source: https://github.com/amerkarimhamdy/Amer-Karim-Logarithm-Exponential-Calculator

## Worked examples the tests assert

- **Logarithms:** log₁₀ 1000 = **3**, log₂ 1024 = **10**, log₃ 81 = **4**, ln e = **1**.
- **Solving a^x = b:** 2^x = 8 gives **3**; 10^x = 100 gives **2**; 2^x = 10 gives log₂10. A negative or
  zero right side is refused, because a^x is always positive.
- **Antilog:** 10³ = **1000**, 2¹⁰ = **1024**, e⁰ = **1**; a result too large to show is refused rather
  than returned as Infinity.
- **The laws** with base 10, m = 100, n = 1000, p = 2: log(mn) = log m + log n, log(m/n) = log m − log n,
  log(mᵖ) = p log m, and log(100000) = 5.
- **Growth:** N₀ = 100 at k = 0.05 for 10 units gives 100e^0.5 with a doubling time of ln2/0.05; at
  k = −0.05 the same formula gives a half life of ln2/0.05.
- **Half life:** 80 with T = 5 leaves **40** after 5 and **10** after 15; 80 down to 10 takes **15**.
- **Compound interest:** 1000 at 10% for 2 years compounded yearly is **1210**, and continuous
  compounding is higher still; monthly compounding sits between the two, which the tests assert.

## What the tests also check

- 200 seeded cases where the antilog of a logarithm returns the original number and solving a^x = b
  gives the same answer as the logarithm.
- 200 seeded triples where all three laws hold to 1e-9.
- Refusals: a base of zero, one or below, a log of a zero or negative number, a negative right side, a
  zero half life, a zero starting amount, zero or fractional compounding periods.

This repo needed no bug fix in the library: the suite passed against the shipped code.

## Tests

```bash
npm test          # node --test, 9 groups
```

## Layout

```
index.html   the page: one panel per topic
lib.js       the library (browser global LogLib, or require in Node)
test/        node:test suite against lib.js
```

## Limits

- Real numbers only; no complex logarithms.
- Growth uses the e^(kt) form, half life the (1/2)^(t/T) form, and the page shows both.
- Compound interest assumes a constant rate.

## License

MIT, Copyright (c) 2026 Amer Karim. See [LICENSE](LICENSE).

الصفحة عربية بالكامل: العنوان والبطاقات والتلميحات وجداول النتائج ورسائل الرفض، مع عزل الأرقام في اتجاه من اليسار إلى اليمين.