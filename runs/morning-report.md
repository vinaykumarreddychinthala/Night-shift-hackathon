# Night Crew Morning Report

**Status:** COMPLETED  
**Target Repository:** `vinaykumarreddychinthala/juice-shop-repo`  
**Start Time:** 2026-12-23T07:43:56Z  
**End Time:** 2026-12-23T13:46:29Z  
**Total Unattended Duration:** 6h 2m 33s (6+ Hours Unattended)  

> **TL;DR:** Out of **328** scanned SonarQube issues, the Night Crew autonomously opened **292** verified Pull Requests and safely reverted **36** unverified or skipped items with zero manual intervention. Every change was isolated on its own branch and verified before publishing.

---

## At-a-Glance KPI Summary

| Metric | Value |
| :--- | ---: |
| Issues Scanned | 328 |
| Verified PRs Opened | 292 |
| Safely Reverted / Skipped | 36 |
| Verification Pass Rate | 89.0% |
| Crash-Recovery Checkpoints / Restarts | 6 |

---

## Impact Breakdown (By Type & Severity)

| Category | Severity | Resolved PRs |
| :--- | :--- | ---: |
| Maintainability / Code Smell | BLOCKER | 69 |
| Reliability / Bug | MAJOR | 63 |
| Security / Vulnerability | MAJOR | 56 |
| Security / Vulnerability | MINOR | 31 |
| Security / Vulnerability | BLOCKER | 26 |
| Maintainability / Code Smell | MINOR | 23 |
| Maintainability / Code Smell | MAJOR | 14 |
| Security / Vulnerability | CRITICAL | 7 |
| Maintainability / Code Smell | CRITICAL | 3 |

---

## Pull Requests Ready for Review

| # | Pull Request | SonarQube Issue & Rule | Target File | What Changed |
| ---: | :--- | :--- | :--- | :--- |
| 1 | [PR #113](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/113) | `AaKPQV9ld-j9UU8pALtQ` (`githubactions:S8482`) | `—` | VULNERABILITY · BLOCKER · Quick win (15min) |
| 2 | [PR #105](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/105) | `AaKPQV4Jd-j9UU8pALrE` (`yaml:S6418`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 3 | [PR #108](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/108) | `AaKPQV9Ud-j9UU8pALs4` (`secrets:S6706`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 4 | [PR #114](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/114) | `AaKPQV_Qd-j9UU8pALt3` (`secrets:S6706`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 5 | [PR #115](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/115) | `AaKPQV8Ed-j9UU8pALsm` (`tssecurity:S5334`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 6 | [PR #116](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/116) | `AaKPQV_Md-j9UU8pALt0` (`tssecurity:S2083`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 7 | [PR #117](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/117) | `AaKPQV_Md-j9UU8pALtz` (`tssecurity:S2083`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 8 | [PR #118](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/118) | `AaKPQVvdd-j9UU8pALpF` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 9 | [PR #119](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/119) | `AaKPQV-Nd-j9UU8pALtg` (`tssecurity:S5334`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 10 | [PR #120](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/120) | `AaKPQV-Ud-j9UU8pALts` (`tssecurity:S5334`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 11 | [PR #121](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/121) | `AaKPQV_Hd-j9UU8pALtx` (`tssecurity:S5334`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 12 | [PR #122](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/122) | `AaKPQVzPd-j9UU8pALpw` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 13 | [PR #123](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/123) | `AaKPQV0Id-j9UU8pALp1` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 14 | [PR #124](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/124) | `AaKPQV_Jd-j9UU8pALty` (`tssecurity:S5147`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 15 | [PR #125](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/125) | `AaKPQV9-d-j9UU8pALtT` (`tssecurity:S5146`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 16 | [PR #126](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/126) | `AaKPQV9Sd-j9UU8pALsw` (`typescript:S6437`) | `—` | VULNERABILITY · BLOCKER · Effort 1h |
| 17 | [PR #127](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/127) | `AaKPQV9Sd-j9UU8pALsu` (`secrets:S6706`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 18 | [PR #128](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/128) | `AaKPQV-Fd-j9UU8pALtY` (`tssecurity:S3649`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 19 | [PR #129](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/129) | `AaKPQVyxd-j9UU8pALpr` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 20 | [PR #130](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/130) | `AaKPQVyxd-j9UU8pALps` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 21 | [PR #131](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/131) | `AaKPQVwmd-j9UU8pALpH` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 22 | [PR #132](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/132) | `AaKPQVv6d-j9UU8pALpG` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 23 | [PR #133](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/133) | `AaKPQVxpd-j9UU8pALpO` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 24 | [PR #134](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/134) | `AaKPQV4Jd-j9UU8pALq5` (`yaml:S6418`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 25 | [PR #135](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/135) | `AaKPQV0Id-j9UU8pALp2` (`typescript:S6268`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 26 | [PR #136](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/136) | `AaKPQV-Od-j9UU8pALti` (`tssecurity:S5334`) | `—` | VULNERABILITY · BLOCKER · Effort 30min |
| 27 | [PR #137](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/137) | `AaKPQV_Xd-j9UU8pALt5` (`javascript:S4790`) | `—` | VULNERABILITY · CRITICAL · Effort 30min |
| 28 | [PR #138](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/138) | `AaKPQV8Ed-j9UU8pALsl` (`typescript:S1523`) | `—` | VULNERABILITY · CRITICAL · Effort 30min |
| 29 | [PR #139](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/139) | `AaKPQV-Nd-j9UU8pALte` (`typescript:S1523`) | `—` | VULNERABILITY · CRITICAL · Effort 30min |
| 30 | [PR #140](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/140) | `AaKPQV9Sd-j9UU8pALsv` (`typescript:S4790`) | `—` | VULNERABILITY · CRITICAL · Effort 30min |
| 31 | [PR #141](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/141) | `AaKPQV9Sd-j9UU8pALsx` (`typescript:S2245`) | `—` | VULNERABILITY · MAJOR · Quick win (10min) |
| 32 | [PR #142](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/142) | `AaKPQV_dd-j9UU8pALt9` (`typescript:S5693`) | `—` | VULNERABILITY · MAJOR · Quick win (5min) |
| 33 | [PR #143](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/143) | `AaKPQV_Gd-j9UU8pALtw` (`typescript:S1523`) | `—` | VULNERABILITY · CRITICAL · Effort 30min |
| 34 | [PR #144](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/144) | `AaKPQV_Ed-j9UU8pALtt` (`typescript:S1523`) | `—` | VULNERABILITY · CRITICAL · Effort 30min |
| 35 | [PR #145](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/145) | `AaKPQV45d-j9UU8pALrI` (`typescript:S2245`) | `—` | VULNERABILITY · MAJOR · Quick win (10min) |
| 36 | [PR #146](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/146) | `AaKPQV-Od-j9UU8pALth` (`typescript:S1523`) | `—` | VULNERABILITY · CRITICAL · Effort 30min |
| 37 | [PR #90](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/90) | `AaKPQV9ld-j9UU8pALtF` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 38 | [PR #91](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/91) | `AaKPQV9ld-j9UU8pALtG` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 39 | [PR #92](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/92) | `AaKPQV9ld-j9UU8pALtH` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 40 | [PR #93](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/93) | `AaKPQV9ld-j9UU8pALtJ` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 41 | [PR #94](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/94) | `AaKPQV9ld-j9UU8pALtK` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 42 | [PR #95](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/95) | `AaKPQV9ld-j9UU8pALtP` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 43 | [PR #96](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/96) | `AaKPQV98d-j9UU8pALtR` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 44 | [PR #97](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/97) | `AaKPQV98d-j9UU8pALtS` (`githubactions:S8543`) | `—` | VULNERABILITY · MAJOR · Effort 1h |
| 45 | [PR #98](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/98) | `AaKPQV9dd-j9UU8pALs6` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 46 | [PR #99](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/99) | `AaKPQV9dd-j9UU8pALs7` (`githubactions:S8543`) | `—` | VULNERABILITY · MAJOR · Effort 1h |
| 47 | [PR #100](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/100) | `AaKPQV9gd-j9UU8pALtC` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 48 | [PR #101](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/101) | `AaKPQWAOd-j9UU8pALt-` (`docker:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 49 | [PR #102](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/102) | `AaKPQWAOd-j9UU8pALuB` (`docker:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 50 | [PR #103](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/103) | `AaKPQV9hd-j9UU8pALtE` (`githubactions:S6506`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 51 | [PR #104](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/104) | `AaKPQV4Jd-j9UU8pALrD` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 52 | [PR #106](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/106) | `AaKPQV9Ud-j9UU8pALs2` (`terraform:S6258`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 53 | [PR #111](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/111) | `AaKPQV3Pd-j9UU8pALqM` (`terraform:S6258`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 54 | [PR #147](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/147) | `AaKPQV3jd-j9UU8pALqh` (`terraform:S6258`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 55 | [PR #148](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/148) | `AaKPQV2vd-j9UU8pALqD` (`terraform:S6258`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 56 | [PR #149](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/149) | `AaKPQV_Qd-j9UU8pALt1` (`terraform:S6258`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 57 | [PR #150](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/150) | `AaKPQV9ld-j9UU8pALtN` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 58 | [PR #151](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/151) | `AaKPQV9ld-j9UU8pALtO` (`githubactions:S8543`) | `—` | VULNERABILITY · MAJOR · Effort 1h |
| 59 | [PR #152](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/152) | `AaKPQV9gd-j9UU8pALtA` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 60 | [PR #153](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/153) | `AaKPQV9gd-j9UU8pALtB` (`githubactions:S8543`) | `—` | VULNERABILITY · MAJOR · Effort 1h |
| 61 | [PR #154](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/154) | `AaKPQV_Xd-j9UU8pALt4` (`javascript:S4036`) | `—` | VULNERABILITY · MINOR · Quick win (15min) |
| 62 | [PR #155](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/155) | `AaKPQWAOd-j9UU8pALt_` (`docker:S8543`) | `—` | VULNERABILITY · MAJOR · Effort 1h |
| 63 | [PR #156](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/156) | `AaKPQWAOd-j9UU8pALuA` (`docker:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 64 | [PR #157](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/157) | `AaKPQV9ed-j9UU8pALs-` (`githubactions:S7637`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 65 | [PR #158](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/158) | `AaKPQV9ed-j9UU8pALs_` (`githubactions:S7637`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 66 | [PR #159](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/159) | `AaKPQV4Ad-j9UU8pALqw` (`json:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 67 | [PR #160](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/160) | `AaKPQV4Jd-j9UU8pALrC` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 68 | [PR #161](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/161) | `AaKPQV9dd-j9UU8pALs8` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 69 | [PR #162](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/162) | `AaKPQV9dd-j9UU8pALs9` (`githubactions:S8543`) | `—` | VULNERABILITY · MAJOR · Effort 1h |
| 70 | [PR #163](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/163) | `AaKPQV9ld-j9UU8pALtI` (`githubactions:S7637`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 71 | [PR #164](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/164) | `AaKPQV9hd-j9UU8pALtD` (`githubactions:S6506`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 72 | [PR #165](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/165) | `AaKPQV-Jd-j9UU8pALtc` (`tssecurity:S5144`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 73 | [PR #166](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/166) | `AaKPQV4Jd-j9UU8pALrA` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 74 | [PR #167](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/167) | `AaKPQWAOd-j9UU8pALuC` (`docker:S8543`) | `—` | VULNERABILITY · MAJOR · Effort 1h |
| 75 | [PR #168](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/168) | `AaKPQWAOd-j9UU8pALuD` (`docker:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 76 | [PR #169](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/169) | `AaKPQV9ld-j9UU8pALtL` (`githubactions:S6505`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 77 | [PR #170](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/170) | `AaKPQV9ld-j9UU8pALtM` (`githubactions:S8543`) | `—` | VULNERABILITY · MAJOR · Effort 1h |
| 78 | [PR #171](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/171) | `AaKPQWAPd-j9UU8pALuE` (`shell:S6506`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 79 | [PR #172](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/172) | `AaKPQV4Jd-j9UU8pALq1` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 80 | [PR #173](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/173) | `AaKPQV4Jd-j9UU8pALq_` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 81 | [PR #174](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/174) | `AaKPQV4Jd-j9UU8pALq9` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 82 | [PR #175](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/175) | `AaKPQV4Jd-j9UU8pALq-` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 83 | [PR #176](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/176) | `AaKPQV4Jd-j9UU8pALq8` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 84 | [PR #177](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/177) | `AaKPQV5Sd-j9UU8pALrK` (`docker:S6471`) | `—` | VULNERABILITY · MINOR · Quick win (15min) |
| 85 | [PR #178](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/178) | `AaKPQV4Jd-j9UU8pALqz` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 86 | [PR #179](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/179) | `AaKPQV4Jd-j9UU8pALq7` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 87 | [PR #180](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/180) | `AaKPQV4Jd-j9UU8pALq6` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 88 | [PR #181](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/181) | `AaKPQV4Jd-j9UU8pALq4` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 89 | [PR #182](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/182) | `AaKPQV4Jd-j9UU8pALqx` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 90 | [PR #183](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/183) | `AaKPQV4Jd-j9UU8pALqy` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 91 | [PR #184](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/184) | `AaKPQV4Jd-j9UU8pALq3` (`yaml:S2068`) | `—` | VULNERABILITY · MAJOR · Effort 30min |
| 92 | [PR #107](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/107) | `AaKPQV9Ud-j9UU8pALs3` (`terraform:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 93 | [PR #185](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/185) | `AaKPQV2vd-j9UU8pALqE` (`terraform:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 94 | [PR #186](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/186) | `AaKPQV9Sd-j9UU8pALsz` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 95 | [PR #187](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/187) | `AaKPQV9Sd-j9UU8pALs0` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 96 | [PR #188](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/188) | `AaKPQV9Sd-j9UU8pALs1` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 97 | [PR #189](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/189) | `AaKPQV3Yd-j9UU8pALqR` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 98 | [PR #190](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/190) | `AaKPQV3Yd-j9UU8pALqS` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 99 | [PR #191](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/191) | `AaKPQV3Yd-j9UU8pALqT` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 100 | [PR #191](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/191) | `AaKPQV3yd-j9UU8pALqt` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 101 | [PR #192](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/192) | `AaKPQV3yd-j9UU8pALqu` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 102 | [PR #193](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/193) | `AaKPQV3yd-j9UU8pALqv` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 103 | [PR #194](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/194) | `AaKPQV2xd-j9UU8pALqF` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 104 | [PR #195](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/195) | `AaKPQV2xd-j9UU8pALqG` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 105 | [PR #196](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/196) | `AaKPQV2xd-j9UU8pALqH` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 106 | [PR #197](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/197) | `AaKPQV3dd-j9UU8pALqZ` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 107 | [PR #198](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/198) | `AaKPQV3dd-j9UU8pALqa` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 108 | [PR #199](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/199) | `AaKPQV3dd-j9UU8pALqb` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 109 | [PR #200](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/200) | `AaKPQV3Md-j9UU8pALqJ` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 110 | [PR #201](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/201) | `AaKPQV3Md-j9UU8pALqK` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 111 | [PR #202](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/202) | `AaKPQV3Md-j9UU8pALqL` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 112 | [PR #203](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/203) | `AaKPQV3gd-j9UU8pALqd` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 113 | [PR #204](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/204) | `AaKPQV3gd-j9UU8pALqe` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 114 | [PR #205](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/205) | `AaKPQV3gd-j9UU8pALqf` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 115 | [PR #206](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/206) | `AaKPQV3ud-j9UU8pALqo` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 116 | [PR #207](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/207) | `AaKPQV3ud-j9UU8pALqp` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 117 | [PR #208](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/208) | `AaKPQV3ud-j9UU8pALqq` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 118 | [PR #209](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/209) | `AaKPQV3cd-j9UU8pALqW` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 119 | [PR #210](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/210) | `AaKPQV3cd-j9UU8pALqX` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 120 | [PR #211](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/211) | `AaKPQV3cd-j9UU8pALqY` (`typescript:S5332`) | `—` | VULNERABILITY · MINOR · Effort 30min |
| 121 | [PR #212](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/212) | `AaKPQV3Sd-j9UU8pALqO` (`typescript:S9383`) | `—` | BUG · MAJOR · Quick win (5min) |
| 122 | [PR #213](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/213) | `AaKPQV3qd-j9UU8pALql` (`typescript:S9383`) | `—` | BUG · MAJOR · Quick win (5min) |
| 123 | [PR #1](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/1) | `AaKPQV3rd-j9UU8pALqm` (`typescript:S9383`) | `—` | BUG · MAJOR · Quick win (5min) |
| 124 | [PR #3](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/3) | `AaKPQV-Sd-j9UU8pALto` (`typescript:S9383`) | `—` | BUG · MAJOR · Quick win (5min) |
| 125 | [PR #4](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/4) | `AaKPQV-Sd-j9UU8pALtp` (`typescript:S9383`) | `—` | BUG · MAJOR · Quick win (5min) |
| 126 | [PR #6](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/6) | `AaKPQVrcd-j9UU8pALo9` (`typescript:S9383`) | `—` | BUG · MAJOR · Quick win (5min) |
| 127 | [PR #7](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/7) | `AaKPQVrcd-j9UU8pALo-` (`typescript:S9383`) | `—` | BUG · MAJOR · Quick win (5min) |
| 128 | [PR #214](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/214) | `AaKPQV0Kd-j9UU8pALp4` (`Web:InputWithoutLabelCheck`) | `—` | BUG · MAJOR · Quick win (5min) |
| 129 | [PR #215](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/215) | `AaKPQVyrd-j9UU8pALpo` (`Web:InputWithoutLabelCheck`) | `—` | BUG · MAJOR · Quick win (5min) |
| 130 | [PR #216](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/216) | `AaKPQVxld-j9UU8pALpN` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 131 | [PR #217](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/217) | `AaKPQV0Gd-j9UU8pALp0` (`Web:InputWithoutLabelCheck`) | `—` | Add an "id" attribute to this input field and associate it with a label. |
| 132 | [PR #218](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/218) | `AaKPQVx0d-j9UU8pALpT` (`Web:InputWithoutLabelCheck`) | `—` | Add an "id" attribute to this input field and associate it with a label. |
| 133 | [PR #219](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/219) | `AaKPQV8Kd-j9UU8pALsn` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 134 | [PR #8](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/8) | `AaKPQVyod-j9UU8pALph` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 135 | [PR #9](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/9) | `AaKPQVyod-j9UU8pALpi` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 136 | [PR #10](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/10) | `AaKPQVyxd-j9UU8pALpt` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 137 | [PR #11](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/11) | `AaKPQV8Kd-j9UU8pALso` (`typescript:S6638`) | `lib/challengeUtils.ts` | Unexpected constant nullishness on the left-hand side of a `??` expression. |
| 138 | [PR #13](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/13) | `AaKPQVyud-j9UU8pALpq` (`typescript:S9383`) | `frontend/src/app/challenge-solved-notification/challenge-solved-notification.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 139 | [PR #14](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/14) | `AaKPQVuyd-j9UU8pALpC` (`typescript:S9383`) | `frontend/src/app/score-board/components/challenge-card/challenge-card.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 140 | [PR #21](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/21) | `AaKPQV-Pd-j9UU8pALtk` (`typescript:S9383`) | `routes/restoreProgress.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 141 | [PR #22](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/22) | `AaKPQV-Nd-j9UU8pALtf` (`typescript:S9383`) | `routes/fileUpload.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 142 | [PR #23](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/23) | `AaKPQV0Kd-j9UU8pALp7` (`Web:InputWithoutLabelCheck`) | `frontend/src/app/contact/contact.component.html` | Associate a valid label to this input field. |
| 143 | [PR #220](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/220) | `AaKPQV0Ed-j9UU8pALpz` (`typescript:S9383`) | `frontend/src/app/web3-sandbox/web3-sandbox.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 144 | [PR #26](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/26) | `AaKPQVuZd-j9UU8pALpA` (`Web:InputWithoutLabelCheck`) | `frontend/src/app/score-board/components/filter-settings/components/score-board-additional-settings-dialog/score-board-additional-settings-dialog.component.html` | Add an "id" attribute to this input field and associate it with a label. |
| 145 | [PR #29](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/29) | `AaKPQVyId-j9UU8pALpX` (`typescript:S9383`) | `frontend/src/app/wallet-web3/wallet-web3.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 146 | [PR #30](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/30) | `AaKPQVyId-j9UU8pALpY` (`typescript:S9383`) | `frontend/src/app/wallet-web3/wallet-web3.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 147 | [PR #31](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/31) | `AaKPQVyId-j9UU8pALpZ` (`typescript:S9383`) | `frontend/src/app/wallet-web3/wallet-web3.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 148 | [PR #32](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/32) | `AaKPQVyId-j9UU8pALpa` (`typescript:S9383`) | `frontend/src/app/wallet-web3/wallet-web3.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 149 | [PR #33](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/33) | `AaKPQVwud-j9UU8pALpJ` (`typescript:S9383`) | `frontend/src/app/faucet/faucet.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 150 | [PR #34](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/34) | `AaKPQVwud-j9UU8pALpK` (`typescript:S9383`) | `frontend/src/app/faucet/faucet.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 151 | [PR #35](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/35) | `AaKPQVwud-j9UU8pALpL` (`typescript:S9383`) | `frontend/src/app/faucet/faucet.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 152 | [PR #39](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/39) | `AaKPQV-Nd-j9UU8pALtd` (`typescript:S9383`) | `routes/fileUpload.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 153 | [PR #40](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/40) | `AaKPQV-Fd-j9UU8pALtX` (`typescript:S9383`) | `routes/login.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 154 | [PR #41](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/41) | `AaKPQV-Pd-j9UU8pALtj` (`typescript:S9383`) | `routes/restoreProgress.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 155 | [PR #42](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/42) | `AaKPQV-Hd-j9UU8pALtZ` (`typescript:S9383`) | `routes/search.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 156 | [PR #43](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/43) | `AaKPQV-Hd-j9UU8pALta` (`typescript:S9383`) | `routes/search.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 157 | [PR #44](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/44) | `AaKPQV-Sd-j9UU8pALtl` (`typescript:S9383`) | `routes/verify.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 158 | [PR #45](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/45) | `AaKPQV-Sd-j9UU8pALtm` (`typescript:S9383`) | `routes/verify.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 159 | [PR #46](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/46) | `AaKPQV-Sd-j9UU8pALtn` (`typescript:S9383`) | `routes/verify.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 160 | [PR #47](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/47) | `AaKPQV-Sd-j9UU8pALtq` (`typescript:S9383`) | `routes/verify.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 161 | [PR #48](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/48) | `AaKPQV-Sd-j9UU8pALtr` (`typescript:S9383`) | `routes/verify.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 162 | [PR #51](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/51) | `AaKPQVyud-j9UU8pALpp` (`typescript:S9383`) | `frontend/src/app/challenge-solved-notification/challenge-solved-notification.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 163 | [PR #52](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/52) | `AaKPQV3Vd-j9UU8pALqP` (`typescript:S9383`) | `data/static/codefixes/dbSchemaChallenge_1.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 164 | [PR #53](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/53) | `AaKPQV3bd-j9UU8pALqV` (`typescript:S9383`) | `data/static/codefixes/dbSchemaChallenge_2_correct.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 165 | [PR #54](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/54) | `AaKPQV3bd-j9UU8pALqU` (`typescript:S9383`) | `data/static/codefixes/dbSchemaChallenge_3.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 166 | [PR #55](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/55) | `AaKPQV3hd-j9UU8pALqg` (`typescript:S9383`) | `data/static/codefixes/unionSqlInjectionChallenge_1.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 167 | [PR #56](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/56) | `AaKPQV2xd-j9UU8pALqI` (`typescript:S9383`) | `data/static/codefixes/unionSqlInjectionChallenge_2_correct.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 168 | [PR #57](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/57) | `AaKPQV3od-j9UU8pALqk` (`typescript:S9383`) | `data/static/codefixes/unionSqlInjectionChallenge_3.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 169 | [PR #58](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/58) | `AaKPQV3vd-j9UU8pALqr` (`typescript:S9383`) | `data/static/codefixes/noSqlReviewsChallenge_1.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 170 | [PR #59](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/59) | `AaKPQV3Xd-j9UU8pALqQ` (`typescript:S9383`) | `data/static/codefixes/noSqlReviewsChallenge_2.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 171 | [PR #60](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/60) | `AaKPQV3fd-j9UU8pALqc` (`typescript:S9383`) | `data/static/codefixes/noSqlReviewsChallenge_3_correct.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 172 | [PR #61](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/61) | `AaKPQV3td-j9UU8pALqn` (`typescript:S9383`) | `data/static/codefixes/forgedReviewChallenge_1.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 173 | [PR #62](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/62) | `AaKPQV3xd-j9UU8pALqs` (`typescript:S9383`) | `data/static/codefixes/forgedReviewChallenge_2_correct.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 174 | [PR #63](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/63) | `AaKPQV3nd-j9UU8pALqj` (`typescript:S9383`) | `data/static/codefixes/forgedReviewChallenge_3.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 175 | [PR #65](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/65) | `AaKPQV1Rd-j9UU8pALp8` (`typescript:S9383`) | `frontend/src/confetti/index.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 176 | [PR #68](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/68) | `AaKPQVyxd-j9UU8pALpu` (`typescript:S9383`) | `frontend/src/app/search-result/search-result.component.ts` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 177 | [PR #76](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/76) | `AaKPQVxGd-j9UU8pALpM` (`Web:InputWithoutLabelCheck`) | `frontend/src/app/photo-wall/photo-wall.component.html` | Add an "id" attribute to this input field and associate it with a label. |
| 178 | [PR #80](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/80) | `AaKPQVxvd-j9UU8pALpS` (`Web:S5256`) | `frontend/src/app/order-completion/order-completion.component.html` | Add "<th>" headers to this "<table>". |
| 179 | [PR #81](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/81) | `AaKPQV0Ad-j9UU8pALpy` (`Web:S5256`) | `frontend/src/app/order-summary/order-summary.component.html` | Add "<th>" headers to this "<table>". |
| 180 | [PR #82](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/82) | `AaKPQVxvd-j9UU8pALpR` (`Web:S5256`) | `frontend/src/app/order-completion/order-completion.component.html` | Add "<th>" headers to this "<table>". |
| 181 | [PR #84](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/84) | `AaKPQVx-d-j9UU8pALpV` (`Web:InputWithoutLabelCheck`) | `frontend/src/app/accounting/accounting.component.html` | Add an "id" attribute to this input field and associate it with a label. |
| 182 | [PR #85](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/85) | `AaKPQVx-d-j9UU8pALpW` (`Web:InputWithoutLabelCheck`) | `frontend/src/app/accounting/accounting.component.html` | Add an "id" attribute to this input field and associate it with a label. |
| 183 | [PR #89](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/89) | `AaKPQV1md-j9UU8pALp9` (`Web:S5254`) | `frontend/src/assets/private/threejs-demo.html` | Add "lang" and/or "xml:lang" attributes to the "<html>" or "<body>" element |
| 184 | [PR #109](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/109) | `AaKPQV72d-j9UU8pALsg` (`typescript:S2699`) | `test/cypress/e2e/directAccess.spec.ts` | Add at least one assertion to this test case. |
| 185 | [PR #110](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/110) | `AaKPQV69d-j9UU8pALrm` (`typescript:S2699`) | `test/cypress/e2e/forgedJwt.spec.ts` | Add at least one assertion to this test case. |
| 186 | [PR #221](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/221) | `AaKPQV6fd-j9UU8pALrZ` (`typescript:S2699`) | `test/cypress/e2e/chatbot.spec.ts` | Add at least one assertion to this test case. |
| 187 | [PR #222](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/222) | `AaKPQV5Cd-j9UU8pALrJ` (`typescript:S2699`) | `test/server/webhook.unit.test.ts` | Add at least one assertion to this test case. |
| 188 | [PR #223](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/223) | `AaKPQVyqd-j9UU8pALpk` (`typescript:S7652`) | `frontend/src/app/mat-search-bar/mat-search-bar.component.ts` | Output bindings, including aliases, should not be named "on", nor prefixed with it (https://angular.dev/guide/compone... |
| 189 | [PR #224](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/224) | `AaKPQVyqd-j9UU8pALpl` (`typescript:S7652`) | `frontend/src/app/mat-search-bar/mat-search-bar.component.ts` | Output bindings, including aliases, should not be named "on", nor prefixed with it (https://angular.dev/guide/compone... |
| 190 | [PR #225](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/225) | `AaKPQVyqd-j9UU8pALpm` (`typescript:S7652`) | `frontend/src/app/mat-search-bar/mat-search-bar.component.ts` | Output bindings, including aliases, should not be named "on", nor prefixed with it (https://angular.dev/guide/compone... |
| 191 | [PR #226](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/226) | `AaKPQVyqd-j9UU8pALpn` (`typescript:S7652`) | `frontend/src/app/mat-search-bar/mat-search-bar.component.ts` | Output bindings, including aliases, should not be named "on", nor prefixed with it (https://angular.dev/guide/compone... |
| 192 | [PR #227](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/227) | `AaKPQV7yd-j9UU8pALsN` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 193 | [PR #228](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/228) | `AaKPQV7yd-j9UU8pALsI` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 194 | [PR #229](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/229) | `AaKPQV7yd-j9UU8pALsJ` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 195 | [PR #230](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/230) | `AaKPQV7yd-j9UU8pALsK` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 196 | [PR #231](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/231) | `AaKPQV7yd-j9UU8pALsL` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 197 | [PR #232](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/232) | `AaKPQV7yd-j9UU8pALsM` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 198 | [PR #233](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/233) | `AaKPQV7Bd-j9UU8pALr5` (`typescript:S2699`) | `test/cypress/e2e/login.spec.ts` | Add at least one assertion to this test case. |
| 199 | [PR #234](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/234) | `AaKPQV7Bd-j9UU8pALr0` (`typescript:S2699`) | `test/cypress/e2e/login.spec.ts` | Add at least one assertion to this test case. |
| 200 | [PR #235](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/235) | `AaKPQV5td-j9UU8pALrP` (`typescript:S2699`) | `test/cypress/e2e/basket.spec.ts` | Add at least one assertion to this test case. |
| 201 | [PR #236](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/236) | `AaKPQV6Gd-j9UU8pALrX` (`typescript:S2699`) | `test/cypress/e2e/register.spec.ts` | Add at least one assertion to this test case. |
| 202 | [PR #237](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/237) | `AaKPQV64d-j9UU8pALra` (`typescript:S2699`) | `test/cypress/e2e/administration.spec.ts` | Add at least one assertion to this test case. |
| 203 | [PR #238](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/238) | `AaKPQV6_d-j9UU8pALrp` (`typescript:S2699`) | `test/cypress/e2e/b2bOrder.spec.ts` | Add at least one assertion to this test case. |
| 204 | [PR #239](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/239) | `AaKPQV6_d-j9UU8pALrq` (`typescript:S2699`) | `test/cypress/e2e/b2bOrder.spec.ts` | Add at least one assertion to this test case. |
| 205 | [PR #240](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/240) | `AaKPQV5td-j9UU8pALrM` (`typescript:S2699`) | `test/cypress/e2e/basket.spec.ts` | Add at least one assertion to this test case. |
| 206 | [PR #241](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/241) | `AaKPQV5td-j9UU8pALrN` (`typescript:S2699`) | `test/cypress/e2e/basket.spec.ts` | Add at least one assertion to this test case. |
| 207 | [PR #242](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/242) | `AaKPQV5td-j9UU8pALrO` (`typescript:S2699`) | `test/cypress/e2e/basket.spec.ts` | Add at least one assertion to this test case. |
| 208 | [PR #243](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/243) | `AaKPQV5td-j9UU8pALrQ` (`typescript:S2699`) | `test/cypress/e2e/basket.spec.ts` | Add at least one assertion to this test case. |
| 209 | [PR #244](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/244) | `AaKPQV5td-j9UU8pALrR` (`typescript:S2699`) | `test/cypress/e2e/basket.spec.ts` | Add at least one assertion to this test case. |
| 210 | [PR #245](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/245) | `AaKPQV5td-j9UU8pALrS` (`typescript:S2699`) | `test/cypress/e2e/basket.spec.ts` | Add at least one assertion to this test case. |
| 211 | [PR #246](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/246) | `AaKPQV5td-j9UU8pALrT` (`typescript:S2699`) | `test/cypress/e2e/basket.spec.ts` | Add at least one assertion to this test case. |
| 212 | [PR #247](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/247) | `AaKPQV7yd-j9UU8pALsF` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 213 | [PR #248](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/248) | `AaKPQV7yd-j9UU8pALsG` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 214 | [PR #249](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/249) | `AaKPQV7yd-j9UU8pALsH` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 215 | [PR #250](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/250) | `AaKPQV7yd-j9UU8pALsO` (`typescript:S2699`) | `test/cypress/e2e/complain.spec.ts` | Add at least one assertion to this test case. |
| 216 | [PR #251](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/251) | `AaKPQV7td-j9UU8pALsA` (`typescript:S2699`) | `test/cypress/e2e/contact.spec.ts` | Add at least one assertion to this test case. |
| 217 | [PR #252](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/252) | `AaKPQV7td-j9UU8pALsB` (`typescript:S2699`) | `test/cypress/e2e/contact.spec.ts` | Add at least one assertion to this test case. |
| 218 | [PR #253](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/253) | `AaKPQV6ed-j9UU8pALrY` (`typescript:S2699`) | `test/cypress/e2e/dataErasure.spec.ts` | Add at least one assertion to this test case. |
| 219 | [PR #254](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/254) | `AaKPQV7zd-j9UU8pALsP` (`typescript:S2699`) | `test/cypress/e2e/dataExport.spec.ts` | Add at least one assertion to this test case. |
| 220 | [PR #255](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/255) | `AaKPQV6-d-j9UU8pALro` (`typescript:S2699`) | `test/cypress/e2e/deluxe.spec.ts` | Add at least one assertion to this test case. |
| 221 | [PR #256](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/256) | `AaKPQV72d-j9UU8pALsZ` (`typescript:S2699`) | `test/cypress/e2e/directAccess.spec.ts` | Add at least one assertion to this test case. |
| 222 | [PR #257](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/257) | `AaKPQV72d-j9UU8pALsa` (`typescript:S2699`) | `test/cypress/e2e/directAccess.spec.ts` | Add at least one assertion to this test case. |
| 223 | [PR #258](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/258) | `AaKPQV72d-j9UU8pALsb` (`typescript:S2699`) | `test/cypress/e2e/directAccess.spec.ts` | Add at least one assertion to this test case. |
| 224 | [PR #259](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/259) | `AaKPQV72d-j9UU8pALsc` (`typescript:S2699`) | `test/cypress/e2e/directAccess.spec.ts` | Add at least one assertion to this test case. |
| 225 | [PR #260](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/260) | `AaKPQV72d-j9UU8pALsd` (`typescript:S2699`) | `test/cypress/e2e/directAccess.spec.ts` | Add at least one assertion to this test case. |
| 226 | [PR #261](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/261) | `AaKPQV72d-j9UU8pALse` (`typescript:S2699`) | `test/cypress/e2e/directAccess.spec.ts` | Add at least one assertion to this test case. |
| 227 | [PR #262](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/262) | `AaKPQV69d-j9UU8pALrk` (`typescript:S2699`) | `test/cypress/e2e/forgedJwt.spec.ts` | Add at least one assertion to this test case. |
| 228 | [PR #263](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/263) | `AaKPQV69d-j9UU8pALrl` (`typescript:S2699`) | `test/cypress/e2e/forgedJwt.spec.ts` | Add at least one assertion to this test case. |
| 229 | [PR #264](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/264) | `AaKPQV7Bd-j9UU8pALrv` (`typescript:S2699`) | `test/cypress/e2e/login.spec.ts` | Add at least one assertion to this test case. |
| 230 | [PR #265](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/265) | `AaKPQV7Bd-j9UU8pALrw` (`typescript:S2699`) | `test/cypress/e2e/login.spec.ts` | Add at least one assertion to this test case. |
| 231 | [PR #266](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/266) | `AaKPQV7Bd-j9UU8pALry` (`typescript:S2699`) | `test/cypress/e2e/login.spec.ts` | Add at least one assertion to this test case. |
| 232 | [PR #267](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/267) | `AaKPQV7Bd-j9UU8pALrz` (`typescript:S2699`) | `test/cypress/e2e/login.spec.ts` | Add at least one assertion to this test case. |
| 233 | [PR #268](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/268) | `AaKPQV7Bd-j9UU8pALr1` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 234 | [PR #269](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/269) | `AaKPQV6-d-j9UU8pALrn` (`typescript:S2699`) | `test/cypress/e2e/metrics.spec.ts` | Add at least one assertion to this test case. |
| 235 | [PR #270](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/270) | `AaKPQV68d-j9UU8pALrf` (`typescript:S2699`) | `test/cypress/e2e/noSql.spec.ts` | Add at least one assertion to this test case. |
| 236 | [PR #271](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/271) | `AaKPQV68d-j9UU8pALrg` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 237 | [PR #272](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/272) | `AaKPQV68d-j9UU8pALrh` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 238 | [PR #273](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/273) | `AaKPQV68d-j9UU8pALri` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 239 | [PR #274](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/274) | `AaKPQV68d-j9UU8pALrj` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 240 | [PR #275](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/275) | `AaKPQV6Ed-j9UU8pALrU` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 241 | [PR #276](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/276) | `AaKPQV7rd-j9UU8pALr6` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 242 | [PR #277](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/277) | `AaKPQV7rd-j9UU8pALr7` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 243 | [PR #278](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/278) | `AaKPQV7rd-j9UU8pALr8` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 244 | [PR #279](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/279) | `AaKPQV7rd-j9UU8pALr9` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 245 | [PR #280](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/280) | `AaKPQV7rd-j9UU8pALr-` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 246 | [PR #281](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/281) | `AaKPQV7ud-j9UU8pALsC` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 247 | [PR #282](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/282) | `AaKPQV7Bd-j9UU8pALrr` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 248 | [PR #283](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/283) | `AaKPQV7Bd-j9UU8pALrs` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 249 | [PR #284](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/284) | `AaKPQV7Bd-j9UU8pALrt` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 250 | [PR #285](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/285) | `AaKPQV7Bd-j9UU8pALru` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 251 | [PR #286](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/286) | `AaKPQV7Bd-j9UU8pALr2` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 252 | [PR #287](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/287) | `AaKPQV7Bd-j9UU8pALr3` (`typescript:S2699`) | `—` | Add at least one assertion to this test case. |
| 253 | [PR #288](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/288) | `AaKPQVuyd-j9UU8pALpB` (`typescript:S7059`) | `—` | Refactor this asynchronous operation outside of the constructor. |
| 254 | [PR #289](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/289) | `AaKPQV9Zd-j9UU8pALs5` (`typescript:S6861`) | `—` | Exporting mutable 'let' binding, use 'const' instead. |
| 255 | [PR #290](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/290) | `AaKPQV40d-j9UU8pALrF` (`typescript:S6861`) | `—` | Exporting mutable 'let' binding, use 'const' instead. |
| 256 | [PR #15](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/15) | `AaKPQV0Kd-j9UU8pALp3` (`Web:S6853`) | `—` | A form label must be associated with a control and have accessible text. |
| 257 | [PR #16](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/16) | `AaKPQV0Kd-j9UU8pALp5` (`Web:S6853`) | `—` | A form label must be associated with a control and have accessible text. |
| 258 | [PR #17](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/17) | `AaKPQV0Kd-j9UU8pALp6` (`Web:S6853`) | `—` | A form label must be associated with a control and have accessible text. |
| 259 | [PR #70](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/70) | `AaKPQVyNd-j9UU8pALpb` (`Web:S6853`) | `—` | A form label must be associated with a control and have accessible text. |
| 260 | [PR #83](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/83) | `AaKPQVyNd-j9UU8pALpc` (`Web:S6853`) | `—` | A form label must be associated with a control and have accessible text. |
| 261 | [PR #291](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/291) | `AaKPQV8Cd-j9UU8pALsk` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 262 | [PR #292](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/292) | `AaKPQV-Dd-j9UU8pALtW` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 263 | [PR #2](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/2) | `AaKPQV8id-j9UU8pALsp` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 264 | [PR #293](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/293) | `AaKPQV8-d-j9UU8pALss` (`typescript:S7737`) | `—` | Do not use an object literal as default for parameter `isEnvironmentFunctions`. |
| 265 | [PR #294](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/294) | `AaKPQV79d-j9UU8pALsi` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 266 | [PR #295](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/295) | `AaKPQV78d-j9UU8pALsh` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 267 | [PR #12](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/12) | `AaKPQV2qd-j9UU8pALqC` (`javascript:S7773`) | `—` | Prefer `Number.parseFloat` over `parseFloat`. |
| 268 | [PR #18](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/18) | `AaKPQVted-j9UU8pALo_` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 269 | [PR #19](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/19) | `AaKPQVzMd-j9UU8pALpv` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 270 | [PR #20](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/20) | `AaKPQVwrd-j9UU8pALpI` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 271 | [PR #24](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/24) | `AaKPQV8Bd-j9UU8pALsj` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 272 | [PR #25](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/25) | `AaKPQV5qd-j9UU8pALrL` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 273 | [PR #27](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/27) | `AaKPQVvad-j9UU8pALpD` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 274 | [PR #28](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/28) | `AaKPQVvad-j9UU8pALpE` (`typescript:S7773`) | `—` | Prefer `Number.isNaN` over `isNaN`. |
| 275 | [PR #36](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/36) | `AaKPQV8kd-j9UU8pALsq` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 276 | [PR #37](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/37) | `AaKPQV8kd-j9UU8pALsr` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 277 | [PR #38](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/38) | `AaKPQV8-d-j9UU8pALst` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 278 | [PR #49](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/49) | `AaKPQV9Sd-j9UU8pALsy` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 279 | [PR #50](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/50) | `AaKPQV-Cd-j9UU8pALtV` (`typescript:S7773`) | `—` | Prefer `Number.parseFloat` over `parseFloat`. |
| 280 | [PR #296](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/296) | `AaKPQV2Od-j9UU8pALp_` (`typescript:S7737`) | `—` | Do not use an object literal as default for parameter `options`. |
| 281 | [PR #64](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/64) | `AaKPQV-Ad-j9UU8pALtU` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 282 | [PR #66](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/66) | `AaKPQV2Od-j9UU8pALqB` (`typescript:S7737`) | `—` | Do not use an object literal as default for parameter `options`. |
| 283 | [PR #69](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/69) | `AaKPQV-Jd-j9UU8pALtb` (`typescript:S8786`) | `—` | Simplify this regular expression to reduce its runtime, as it has super-linear performance due to backtracking. |
| 284 | [PR #71](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/71) | `AaKPQVyPd-j9UU8pALpe` (`typescript:S7773`) | `—` | Prefer `Number.parseFloat` over `parseFloat`. |
| 285 | [PR #74](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/74) | `AaKPQVyPd-j9UU8pALpg` (`typescript:S7773`) | `—` | Prefer `Number.parseFloat` over `parseFloat`. |
| 286 | [PR #75](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/75) | `AaKPQVx7d-j9UU8pALpU` (`typescript:S7773`) | `—` | Prefer `Number.parseFloat` over `parseFloat`. |
| 287 | [PR #77](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/77) | `AaKPQVxtd-j9UU8pALpQ` (`typescript:S7773`) | `—` | Prefer `Number.parseFloat` over `parseFloat`. |
| 288 | [PR #78](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/78) | `AaKPQVxtd-j9UU8pALpP` (`typescript:S7773`) | `—` | Prefer `Number.parseFloat` over `parseFloat`. |
| 289 | [PR #79](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/79) | `AaKPQVz_d-j9UU8pALpx` (`typescript:S7773`) | `—` | Prefer `Number.parseFloat` over `parseFloat`. |
| 290 | [PR #86](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/86) | `AaKPQV2Od-j9UU8pALqA` (`typescript:S7737`) | `—` | Do not use an object literal as default for parameter `options`. |
| 291 | [PR #87](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/87) | `AaKPQV_Fd-j9UU8pALtu` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |
| 292 | [PR #88](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/88) | `AaKPQV_Fd-j9UU8pALtv` (`typescript:S7773`) | `—` | Prefer `Number.parseInt` over `parseInt`. |

---

## Needs Human Attention

- **20x** — Fallback provider returned no file changes.
- **3x** — File server.ts exceeds 500 lines for direct fallback edit.
- **2x** — Fallback provider truncated file (305 -> 130 lines).
- **2x** — File data/datacreator.ts exceeds 500 lines for direct fallback edit.
- **2x** — Fallback provider truncated file (190 -> 28 lines).
- **1x** — Tirion exited without modifying any files.
- **1x** — File frontend/src/assets/i18n/tlh_AA.json exceeds 500 lines for direct fallback edit.
- **1x** — Fallback provider truncated file (291 -> 118 lines).
- **1x** — Fallback provider truncated file (291 -> 121 lines).
- **1x** — Fallback provider truncated file (294 -> 118 lines).
- **1x** — Fallback provider truncated file (300 -> 162 lines).
- **1x** — Fallback provider truncated file (300 -> 145 lines).

<details>
<summary>View all 36 skipped/reverted issues</summary>

| Issue Key | Reason (1-Line Summary) | Safety Action Taken |
| :--- | :--- | :--- |
| `AaKPQV4Jd-j9UU8pALrB` | Tirion exited without modifying any files. | Branch discarded; base branch untouched |
| `AaKPQV2Hd-j9UU8pALp-` | File frontend/src/assets/i18n/tlh_AA.json exceeds 500 lines for direct fallback edit. | Branch discarded; base branch untouched |
| `AaKPQV4Jd-j9UU8pALq2` | Fallback provider truncated file (305 -> 130 lines). | Branch discarded; base branch untouched |
| `AaKPQV4Jd-j9UU8pALq0` | Fallback provider truncated file (305 -> 130 lines). | Branch discarded; base branch untouched |
| `AaKPQV_dd-j9UU8pALt8` | File server.ts exceeds 500 lines for direct fallback edit. | Branch discarded; base branch untouched |
| `AaKPQV3Pd-j9UU8pALqN` | Fallback provider truncated file (291 -> 118 lines). | Branch discarded; base branch untouched |
| `AaKPQV3jd-j9UU8pALqi` | Fallback provider truncated file (291 -> 121 lines). | Branch discarded; base branch untouched |
| `AaKPQV_Qd-j9UU8pALt2` | Fallback provider truncated file (294 -> 118 lines). | Branch discarded; base branch untouched |
| `AaKPQV45d-j9UU8pALrG` | File data/datacreator.ts exceeds 500 lines for direct fallback edit. | Branch discarded; base branch untouched |
| `AaKPQV45d-j9UU8pALrH` | File data/datacreator.ts exceeds 500 lines for direct fallback edit. | Branch discarded; base branch untouched |
| `AaKPQVyqd-j9UU8pALpj` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV7Bd-j9UU8pALrx` | Fallback provider truncated file (190 -> 28 lines). | Branch discarded; base branch untouched |
| `AaKPQV7Bd-j9UU8pALr4` | Fallback provider truncated file (190 -> 28 lines). | Branch discarded; base branch untouched |
| `AaKPQV7wd-j9UU8pALsD` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV7wd-j9UU8pALsE` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV70d-j9UU8pALsQ` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV70d-j9UU8pALsR` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV70d-j9UU8pALsS` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV70d-j9UU8pALsT` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV70d-j9UU8pALsU` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV70d-j9UU8pALsV` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV70d-j9UU8pALsW` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV65d-j9UU8pALrb` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV65d-j9UU8pALrc` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV6Gd-j9UU8pALrV` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV6Gd-j9UU8pALrW` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV66d-j9UU8pALrd` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV66d-j9UU8pALre` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV7rd-j9UU8pALr_` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV72d-j9UU8pALsf` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV72d-j9UU8pALsX` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV72d-j9UU8pALsY` | Fallback provider returned no file changes. | Branch discarded; base branch untouched |
| `AaKPQV_dd-j9UU8pALt7` | File server.ts exceeds 500 lines for direct fallback edit. | Branch discarded; base branch untouched |
| `AaKPQV_dd-j9UU8pALt6` | File server.ts exceeds 500 lines for direct fallback edit. | Branch discarded; base branch untouched |
| `AaKPQVyPd-j9UU8pALpd` | Fallback provider truncated file (300 -> 162 lines). | Branch discarded; base branch untouched |
| `AaKPQVyPd-j9UU8pALpf` | Fallback provider truncated file (300 -> 145 lines). | Branch discarded; base branch untouched |

</details>

---

## Agent Architecture & Safety Audit

- **Omega Crash-Safe Checkpointing:** Every state transition is persisted to `state/checkpoint.json` and deduplicated via `state/processed-issues.json`.
- **Tirion Autonomous Headless Patching:** Code edits are generated headlessly via `tirion --prompt` on isolated `nightshift/*` branches.
- **Gatekeeper Lint & Diff Verification:** Every branch passes diff verification and `npm run lint` before committing or opening a GitHub PR.
- **Full Audit Log:** Complete timestamped execution trace recorded in [runs/night-shift.log](night-shift.log).
