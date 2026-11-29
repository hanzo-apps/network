# Lighthouse on https://hanzo.network (performance, v12.6.1)

Mobile is simulated slow 4G with a 4x CPU slowdown. Targets: LCP <= 2.5 s, CLS <= 0.05.

## Before the rebuild (production, 29 Nov 2026, the old site)

```
/ mobile LCP 2.91s CLS 0.000 · /build mobile 2.29s · /pricing mobile 2.18s
```

## After #8 and #9 (production, 29 Nov 2026, one run per page)

```
/ mobile LCP 2.30s CLS 0.000 perf 94
/ desktop LCP 0.76s CLS 0.000 perf 99
/deploy mobile LCP 2.28s CLS 0.000 perf 97
/deploy desktop LCP 0.55s CLS 0.000 perf 100
/inference mobile LCP 2.54s CLS 0.000 perf 88
/inference desktop LCP 0.52s CLS 0.000 perf 100
/providers mobile LCP 2.13s CLS 0.000 perf 98
/providers desktop LCP 0.54s CLS 0.000 perf 100
/providers/join mobile LCP 1.40s CLS 0.000 perf 100
/providers/join desktop LCP 0.63s CLS 0.000 perf 100
/marketplace mobile LCP 2.27s CLS 0.000 perf 97
/marketplace desktop LCP 0.52s CLS 0.000 perf 100
/pricing mobile LCP 2.55s CLS 0.000 perf 95
/pricing desktop LCP 0.52s CLS 0.000 perf 100
/network mobile LCP 2.28s CLS 0.000 perf 96
/network desktop LCP 0.65s CLS 0.000 perf 100
/proof-of-ai mobile LCP 2.61s CLS 0.000 perf 93
/proof-of-ai desktop LCP 0.59s CLS 0.000 perf 100
/security mobile LCP 2.23s CLS 0.000 perf 97
/security desktop LCP 0.50s CLS 0.000 perf 100
/economics mobile LCP 2.19s CLS 0.000 perf 97
/economics desktop LCP 0.51s CLS 0.000 perf 100
/build mobile LCP 2.33s CLS 0.000 perf 95
/build desktop LCP 0.82s CLS 0.000 perf 99
/ecosystem mobile LCP 2.13s CLS 0.000 perf 98
/ecosystem desktop LCP 0.40s CLS 0.000 perf 100
/governance mobile LCP 2.60s CLS 0.000 perf 94
/governance desktop LCP 0.54s CLS 0.000 perf 100
/research mobile LCP 2.58s CLS 0.000 perf 94
/research desktop LCP 0.55s CLS 0.000 perf 100
/roadmap mobile LCP 2.50s CLS 0.000 perf 95
/roadmap desktop LCP 0.52s CLS 0.000 perf 100
```

## Median of three runs, for the pages a single run put over 2.5 s

```
/inference mobile LCP runs 2.54 2.25 2.18 -> median 2.25s
/pricing mobile LCP runs 2.55 2.17 2.17 -> median 2.17s
/proof-of-ai mobile LCP runs 2.61 2.13 2.17 -> median 2.17s
/governance mobile LCP runs 2.60 2.32 2.28 -> median 2.32s
/research mobile LCP runs 2.58 2.22 2.18 -> median 2.22s
/roadmap mobile LCP runs 2.50 2.22 1.41 -> median 2.22s
```
