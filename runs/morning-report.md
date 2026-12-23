# Night Crew Morning Report

**Status:** COMPLETED  
**Target Repository:** `vinaykumarreddychinthala/juice-shop-repo`  
**Start Time:** 2026-12-23T00:18:23Z  
**End Time:** 2026-12-23T06:27:43Z  
**Total Unattended Duration:** 6h 9m 20s (6+ Hours Unattended)  

> **TL;DR:** Out of **328** scanned SonarQube issues, the Night Crew autonomously opened **127** verified Pull Requests and safely reverted **10** unverified or skipped items with zero manual intervention. Every change was isolated on its own branch and verified before publishing.

---

## At-a-Glance KPI Summary

| Metric | Value |
| :--- | ---: |
| Issues Scanned | 328 |
| Verified PRs Opened | 127 |
| Safely Reverted / Skipped | 10 |
| Verification Pass Rate | 92.7% |
| Crash-Recovery Checkpoints / Restarts | 3 |

---

## Impact Breakdown (By Type & Severity)

| Category | Severity | Resolved PRs |
| :--- | :--- | ---: |
| Security / Vulnerability | MAJOR | 56 |
| Security / Vulnerability | MINOR | 31 |
| Security / Vulnerability | BLOCKER | 26 |
| Security / Vulnerability | CRITICAL | 7 |
| Reliability / Bug | MAJOR | 7 |

---

## Pull Requests Ready for Review

| # | Pull Request | SonarQube Issue & Rule | Target File | What Changed |
| ---: | :--- | :--- | :--- | :--- |
| 1 | [PR #113](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/113) | `AaKPQV9ld-j9UU8pALtQ` (`githubactions:S8482`) | `.github/workflows/ci.yml` | Avoid executing downloaded artifacts directly without verification. |
| 2 | [PR #105](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/105) | `AaKPQV4Jd-j9UU8pALrE` (`yaml:S6418`) | `data/static/users.yml` | "credential" detected here, make sure this is not a hard-coded secret. |
| 3 | [PR #108](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/108) | `AaKPQV9Ud-j9UU8pALs4` (`secrets:S6706`) | `infrastructure/terraform/networking.tf` | Make sure this private key gets revoked, changed, and removed from the code. |
| 4 | [PR #114](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/114) | `AaKPQV_Qd-j9UU8pALt3` (`secrets:S6706`) | `terraform/networking.tf` | Make sure this private key gets revoked, changed, and removed from the code. |
| 5 | [PR #115](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/115) | `AaKPQV8Ed-j9UU8pALsm` (`tssecurity:S5334`) | `lib/xml.ts` | Code Injection via unsanitized user input |
| 6 | [PR #116](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/116) | `AaKPQV_Md-j9UU8pALt0` (`tssecurity:S2083`) | `routes/dataErasure.ts` | Path Traversal via unsanitized user input |
| 7 | [PR #117](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/117) | `AaKPQV_Md-j9UU8pALtz` (`tssecurity:S2083`) | `routes/dataErasure.ts` | Path Traversal via unsanitized user input |
| 8 | [PR #118](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/118) | `AaKPQVvdd-j9UU8pALpF` (`typescript:S6268`) | `frontend/src/app/score-board/score-board.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 9 | [PR #119](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/119) | `AaKPQV-Nd-j9UU8pALtg` (`tssecurity:S5334`) | `routes/fileUpload.ts` | Code Injection via unsanitized user input |
| 10 | [PR #120](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/120) | `AaKPQV-Ud-j9UU8pALts` (`tssecurity:S5334`) | `routes/showProductReviews.ts` | Code Injection via unsanitized user input |
| 11 | [PR #121](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/121) | `AaKPQV_Hd-j9UU8pALtx` (`tssecurity:S5334`) | `routes/trackOrder.ts` | Code Injection via unsanitized user input |
| 12 | [PR #122](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/122) | `AaKPQVzPd-j9UU8pALpw` (`typescript:S6268`) | `frontend/src/app/about/about.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 13 | [PR #123](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/123) | `AaKPQV0Id-j9UU8pALp1` (`typescript:S6268`) | `frontend/src/app/administration/administration.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 14 | [PR #124](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/124) | `AaKPQV_Jd-j9UU8pALty` (`tssecurity:S5147`) | `routes/updateProductReviews.ts` | NoSQL Injection via unsanitized user input |
| 15 | [PR #125](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/125) | `AaKPQV9-d-j9UU8pALtT` (`tssecurity:S5146`) | `routes/redirect.ts` | Open Redirect via unsanitized user input |
| 16 | [PR #126](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/126) | `AaKPQV9Sd-j9UU8pALsw` (`typescript:S6437`) | `lib/insecurity.ts` | Revoke and change this password, as it is compromised. |
| 17 | [PR #127](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/127) | `AaKPQV9Sd-j9UU8pALsu` (`secrets:S6706`) | `lib/insecurity.ts` | Make sure this private key gets revoked, changed, and removed from the code. |
| 18 | [PR #128](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/128) | `AaKPQV-Fd-j9UU8pALtY` (`tssecurity:S3649`) | `routes/login.ts` | SQL Injection via unsanitized user input |
| 19 | [PR #129](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/129) | `AaKPQVyxd-j9UU8pALpr` (`typescript:S6268`) | `frontend/src/app/search-result/search-result.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 20 | [PR #130](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/130) | `AaKPQVyxd-j9UU8pALps` (`typescript:S6268`) | `frontend/src/app/search-result/search-result.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 21 | [PR #131](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/131) | `AaKPQVwmd-j9UU8pALpH` (`typescript:S6268`) | `frontend/src/app/last-login-ip/last-login-ip.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 22 | [PR #132](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/132) | `AaKPQVv6d-j9UU8pALpG` (`typescript:S6268`) | `frontend/src/app/track-result/track-result.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 23 | [PR #133](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/133) | `AaKPQVxpd-j9UU8pALpO` (`typescript:S6268`) | `frontend/src/app/data-export/data-export.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 24 | [PR #134](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/134) | `AaKPQV4Jd-j9UU8pALq5` (`yaml:S6418`) | `data/static/users.yml` | "Secret" detected here, make sure this is not a hard-coded secret. |
| 25 | [PR #135](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/135) | `AaKPQV0Id-j9UU8pALp2` (`typescript:S6268`) | `frontend/src/app/administration/administration.component.ts` | Make sure disabling Angular built-in sanitization is safe here. |
| 26 | [PR #136](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/136) | `AaKPQV-Od-j9UU8pALti` (`tssecurity:S5334`) | `routes/b2bOrder.ts` | Code Injection via unsanitized user input |
| 27 | [PR #137](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/137) | `AaKPQV_Xd-j9UU8pALt5` (`javascript:S4790`) | `scripts/package.mjs` | Make sure this weak hash algorithm is not used in a sensitive context here. |
| 28 | [PR #138](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/138) | `AaKPQV8Ed-j9UU8pALsl` (`typescript:S1523`) | `lib/xml.ts` | Make sure that this dynamic injection or execution of code is safe. |
| 29 | [PR #139](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/139) | `AaKPQV-Nd-j9UU8pALte` (`typescript:S1523`) | `routes/fileUpload.ts` | Make sure that this dynamic injection or execution of code is safe. |
| 30 | [PR #140](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/140) | `AaKPQV9Sd-j9UU8pALsv` (`typescript:S4790`) | `lib/insecurity.ts` | Make sure this weak hash algorithm is not used in a sensitive context here. |
| 31 | [PR #141](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/141) | `AaKPQV9Sd-j9UU8pALsx` (`typescript:S2245`) | `lib/insecurity.ts` | Make sure that using this pseudorandom number generator is safe here. |
| 32 | [PR #142](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/142) | `AaKPQV_dd-j9UU8pALt9` (`typescript:S5693`) | `server.ts` | Make sure the content length limit is safe here. |
| 33 | [PR #143](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/143) | `AaKPQV_Gd-j9UU8pALtw` (`typescript:S1523`) | `routes/captcha.ts` | Make sure that this dynamic injection or execution of code is safe. |
| 34 | [PR #144](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/144) | `AaKPQV_Ed-j9UU8pALtt` (`typescript:S1523`) | `routes/userProfile.ts` | Make sure that this dynamic injection or execution of code is safe. |
| 35 | [PR #145](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/145) | `AaKPQV45d-j9UU8pALrI` (`typescript:S2245`) | `data/datacreator.ts` | Make sure that using this pseudorandom number generator is safe here. |
| 36 | [PR #146](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/146) | `AaKPQV-Od-j9UU8pALth` (`typescript:S1523`) | `routes/b2bOrder.ts` | Make sure that this dynamic injection or execution of code is safe. |
| 37 | [PR #90](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/90) | `AaKPQV9ld-j9UU8pALtF` (`githubactions:S6505`) | `.github/workflows/ci.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 38 | [PR #91](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/91) | `AaKPQV9ld-j9UU8pALtG` (`githubactions:S6505`) | `.github/workflows/ci.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 39 | [PR #92](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/92) | `AaKPQV9ld-j9UU8pALtH` (`githubactions:S6505`) | `.github/workflows/ci.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 40 | [PR #93](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/93) | `AaKPQV9ld-j9UU8pALtJ` (`githubactions:S6505`) | `.github/workflows/ci.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 41 | [PR #94](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/94) | `AaKPQV9ld-j9UU8pALtK` (`githubactions:S6505`) | `.github/workflows/ci.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 42 | [PR #95](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/95) | `AaKPQV9ld-j9UU8pALtP` (`githubactions:S6505`) | `.github/workflows/ci.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 43 | [PR #96](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/96) | `AaKPQV98d-j9UU8pALtR` (`githubactions:S6505`) | `.github/workflows/floating-dependency-compatibility.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 44 | [PR #97](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/97) | `AaKPQV98d-j9UU8pALtS` (`githubactions:S8543`) | `.github/workflows/floating-dependency-compatibility.yml` | Using dependencies without locking resolved versions is security-sensitive. |
| 45 | [PR #98](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/98) | `AaKPQV9dd-j9UU8pALs6` (`githubactions:S6505`) | `.github/workflows/frontend-bundle-analysis.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 46 | [PR #99](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/99) | `AaKPQV9dd-j9UU8pALs7` (`githubactions:S8543`) | `.github/workflows/frontend-bundle-analysis.yml` | Using dependencies without locking resolved versions is security-sensitive. |
| 47 | [PR #100](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/100) | `AaKPQV9gd-j9UU8pALtC` (`githubactions:S6505`) | `.github/workflows/release.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 48 | [PR #101](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/101) | `AaKPQWAOd-j9UU8pALt-` (`docker:S6505`) | `Dockerfile` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 49 | [PR #102](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/102) | `AaKPQWAOd-j9UU8pALuB` (`docker:S6505`) | `Dockerfile` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 50 | [PR #103](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/103) | `AaKPQV9hd-j9UU8pALtE` (`githubactions:S6506`) | `.github/workflows/update-challenges-ebook.yml` | Not disabling redirects might allow for redirections to insecure websites. Make sure it is safe here. |
| 51 | [PR #104](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/104) | `AaKPQV4Jd-j9UU8pALrD` (`yaml:S2068`) | `data/static/users.yml` | "password" detected here, make sure this is not a hard-coded credential. |
| 52 | [PR #106](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/106) | `AaKPQV9Ud-j9UU8pALs2` (`terraform:S6258`) | `infrastructure/terraform/networking.tf` | Omitting "access_logs" makes logs incomplete. Make sure it is safe here. |
| 53 | [PR #111](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/111) | `AaKPQV3Pd-j9UU8pALqM` (`terraform:S6258`) | `data/static/codefixes/iacLeakedKeyChallenge_1.tf` | Omitting "access_logs" makes logs incomplete. Make sure it is safe here. |
| 54 | [PR #147](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/147) | `AaKPQV3jd-j9UU8pALqh` (`terraform:S6258`) | `data/static/codefixes/iacLeakedKeyChallenge_2.tf` | Omitting "access_logs" makes logs incomplete. Make sure it is safe here. |
| 55 | [PR #148](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/148) | `AaKPQV2vd-j9UU8pALqD` (`terraform:S6258`) | `data/static/codefixes/iacLeakedKeyChallenge_3_correct.tf` | Omitting "access_logs" makes logs incomplete. Make sure it is safe here. |
| 56 | [PR #149](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/149) | `AaKPQV_Qd-j9UU8pALt1` (`terraform:S6258`) | `terraform/networking.tf` | Omitting "access_logs" makes logs incomplete. Make sure it is safe here. |
| 57 | [PR #150](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/150) | `AaKPQV9ld-j9UU8pALtN` (`githubactions:S6505`) | `.github/workflows/ci.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 58 | [PR #151](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/151) | `AaKPQV9ld-j9UU8pALtO` (`githubactions:S8543`) | `.github/workflows/ci.yml` | Using dependencies without locking resolved versions is security-sensitive. |
| 59 | [PR #152](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/152) | `AaKPQV9gd-j9UU8pALtA` (`githubactions:S6505`) | `.github/workflows/release.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 60 | [PR #153](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/153) | `AaKPQV9gd-j9UU8pALtB` (`githubactions:S8543`) | `.github/workflows/release.yml` | Using dependencies without locking resolved versions is security-sensitive. |
| 61 | [PR #154](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/154) | `AaKPQV_Xd-j9UU8pALt4` (`javascript:S4036`) | `scripts/package.mjs` | Make sure the "PATH" variable only contains fixed, unwriteable directories. |
| 62 | [PR #155](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/155) | `AaKPQWAOd-j9UU8pALt_` (`docker:S8543`) | `Dockerfile` | Using dependencies without locking resolved versions is security-sensitive. |
| 63 | [PR #156](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/156) | `AaKPQWAOd-j9UU8pALuA` (`docker:S6505`) | `Dockerfile` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 64 | [PR #157](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/157) | `AaKPQV9ed-j9UU8pALs-` (`githubactions:S7637`) | `.github/workflows/image_actions.yml` | Use full commit SHA hash for this dependency. |
| 65 | [PR #158](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/158) | `AaKPQV9ed-j9UU8pALs_` (`githubactions:S7637`) | `.github/workflows/image_actions.yml` | Use full commit SHA hash for this dependency. |
| 66 | [PR #159](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/159) | `AaKPQV4Ad-j9UU8pALqw` (`json:S2068`) | `data/static/i18n/nl_NL.json` | "password" detected here, make sure this is not a hard-coded credential. |
| 67 | [PR #160](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/160) | `AaKPQV4Jd-j9UU8pALrC` (`yaml:S2068`) | `data/static/users.yml` | "password" detected here, make sure this is not a hard-coded credential. |
| 68 | [PR #161](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/161) | `AaKPQV9dd-j9UU8pALs8` (`githubactions:S6505`) | `.github/workflows/frontend-bundle-analysis.yml` | "npx" can install packages on-demand and run their lifecycle scripts. |
| 69 | [PR #162](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/162) | `AaKPQV9dd-j9UU8pALs9` (`githubactions:S8543`) | `.github/workflows/frontend-bundle-analysis.yml` | Define exact package version to avoid installing unverified releases. |
| 70 | [PR #163](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/163) | `AaKPQV9ld-j9UU8pALtI` (`githubactions:S7637`) | `.github/workflows/ci.yml` | Use full commit SHA hash for this dependency. |
| 71 | [PR #164](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/164) | `AaKPQV9hd-j9UU8pALtD` (`githubactions:S6506`) | `.github/workflows/update-challenges-ebook.yml` | Not disabling redirects might allow for redirections to insecure websites. Make sure it is safe here. |
| 72 | [PR #165](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/165) | `AaKPQV-Jd-j9UU8pALtc` (`tssecurity:S5144`) | `routes/profileImageUrlUpload.ts` | Server-Side Request Forgery via unsanitized user input |
| 73 | [PR #166](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/166) | `AaKPQV4Jd-j9UU8pALrA` (`yaml:S2068`) | `data/static/users.yml` | "password" detected here, make sure this is not a hard-coded credential. |
| 74 | [PR #167](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/167) | `AaKPQWAOd-j9UU8pALuC` (`docker:S8543`) | `Dockerfile` | Using dependencies without locking resolved versions is security-sensitive. |
| 75 | [PR #168](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/168) | `AaKPQWAOd-j9UU8pALuD` (`docker:S6505`) | `Dockerfile` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 76 | [PR #169](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/169) | `AaKPQV9ld-j9UU8pALtL` (`githubactions:S6505`) | `.github/workflows/ci.yml` | Omitting "--ignore-scripts" allows lifecycle scripts to run during package installation. |
| 77 | [PR #170](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/170) | `AaKPQV9ld-j9UU8pALtM` (`githubactions:S8543`) | `.github/workflows/ci.yml` | Using dependencies without locking resolved versions is security-sensitive. |
| 78 | [PR #171](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/171) | `AaKPQWAPd-j9UU8pALuE` (`shell:S6506`) | `vagrant/bootstrap.sh` | Not enforcing HTTPS here might allow for redirections to insecure websites. Make sure it is safe here. |
| 79 | [PR #172](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/172) | `AaKPQV4Jd-j9UU8pALq1` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 80 | [PR #173](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/173) | `AaKPQV4Jd-j9UU8pALq_` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 81 | [PR #174](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/174) | `AaKPQV4Jd-j9UU8pALq9` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 82 | [PR #175](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/175) | `AaKPQV4Jd-j9UU8pALq-` (`yaml:S2068`) | `data/static/users.yml` | "password" detected here, make sure this is not a hard-coded credential. |
| 83 | [PR #176](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/176) | `AaKPQV4Jd-j9UU8pALq8` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 84 | [PR #177](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/177) | `AaKPQV5Sd-j9UU8pALrK` (`docker:S6471`) | `—` | The "alpine" image runs with "root" as the default user. Make sure it is safe here. |
| 85 | [PR #178](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/178) | `AaKPQV4Jd-j9UU8pALqz` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 86 | [PR #179](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/179) | `AaKPQV4Jd-j9UU8pALq7` (`yaml:S2068`) | `data/static/users.yml` | "password" detected here, make sure this is not a hard-coded credential. |
| 87 | [PR #180](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/180) | `AaKPQV4Jd-j9UU8pALq6` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 88 | [PR #181](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/181) | `AaKPQV4Jd-j9UU8pALq4` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 89 | [PR #182](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/182) | `AaKPQV4Jd-j9UU8pALqx` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 90 | [PR #183](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/183) | `AaKPQV4Jd-j9UU8pALqy` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 91 | [PR #184](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/184) | `AaKPQV4Jd-j9UU8pALq3` (`yaml:S2068`) | `—` | "password" detected here, make sure this is not a hard-coded credential. |
| 92 | [PR #107](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/107) | `AaKPQV9Ud-j9UU8pALs3` (`terraform:S5332`) | `—` | Make sure allowing clear-text traffic is safe here. |
| 93 | [PR #185](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/185) | `AaKPQV2vd-j9UU8pALqE` (`terraform:S5332`) | `—` | Make sure allowing clear-text traffic is safe here. |
| 94 | [PR #186](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/186) | `AaKPQV9Sd-j9UU8pALsz` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 95 | [PR #187](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/187) | `AaKPQV9Sd-j9UU8pALs0` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 96 | [PR #188](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/188) | `AaKPQV9Sd-j9UU8pALs1` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 97 | [PR #189](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/189) | `AaKPQV3Yd-j9UU8pALqR` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 98 | [PR #190](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/190) | `AaKPQV3Yd-j9UU8pALqS` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 99 | [PR #191](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/191) | `AaKPQV3Yd-j9UU8pALqT` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 100 | [PR #191](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/191) | `AaKPQV3yd-j9UU8pALqt` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 101 | [PR #192](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/192) | `AaKPQV3yd-j9UU8pALqu` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 102 | [PR #193](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/193) | `AaKPQV3yd-j9UU8pALqv` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 103 | [PR #194](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/194) | `AaKPQV2xd-j9UU8pALqF` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 104 | [PR #195](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/195) | `AaKPQV2xd-j9UU8pALqG` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 105 | [PR #196](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/196) | `AaKPQV2xd-j9UU8pALqH` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 106 | [PR #197](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/197) | `AaKPQV3dd-j9UU8pALqZ` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 107 | [PR #198](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/198) | `AaKPQV3dd-j9UU8pALqa` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 108 | [PR #199](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/199) | `AaKPQV3dd-j9UU8pALqb` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 109 | [PR #200](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/200) | `AaKPQV3Md-j9UU8pALqJ` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 110 | [PR #201](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/201) | `AaKPQV3Md-j9UU8pALqK` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 111 | [PR #202](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/202) | `AaKPQV3Md-j9UU8pALqL` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 112 | [PR #203](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/203) | `AaKPQV3gd-j9UU8pALqd` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 113 | [PR #204](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/204) | `AaKPQV3gd-j9UU8pALqe` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 114 | [PR #205](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/205) | `AaKPQV3gd-j9UU8pALqf` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 115 | [PR #206](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/206) | `AaKPQV3ud-j9UU8pALqo` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 116 | [PR #207](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/207) | `AaKPQV3ud-j9UU8pALqp` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 117 | [PR #208](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/208) | `AaKPQV3ud-j9UU8pALqq` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 118 | [PR #209](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/209) | `AaKPQV3cd-j9UU8pALqW` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 119 | [PR #210](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/210) | `AaKPQV3cd-j9UU8pALqX` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 120 | [PR #211](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/211) | `AaKPQV3cd-j9UU8pALqY` (`typescript:S5332`) | `—` | Using http protocol is insecure. Use https instead. |
| 121 | [PR #212](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/212) | `AaKPQV3Sd-j9UU8pALqO` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 122 | [PR #213](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/213) | `AaKPQV3qd-j9UU8pALql` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 123 | [PR #1](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/1) | `AaKPQV3rd-j9UU8pALqm` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 124 | [PR #3](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/3) | `AaKPQV-Sd-j9UU8pALto` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 125 | [PR #4](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/4) | `AaKPQV-Sd-j9UU8pALtp` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 126 | [PR #6](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/6) | `AaKPQVrcd-j9UU8pALo9` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |
| 127 | [PR #7](https://github.com/vinaykumarreddychinthala/juice-shop-repo/pull/7) | `AaKPQVrcd-j9UU8pALo-` (`typescript:S9383`) | `—` | Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicit... |

---

## Needs Human Attention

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

---

## Agent Architecture & Safety Audit

- **Omega Crash-Safe Checkpointing:** Every state transition is persisted to `state/checkpoint.json` and deduplicated via `state/processed-issues.json`.
- **Tirion Autonomous Headless Patching:** Code edits are generated headlessly via `tirion --prompt` on isolated `nightshift/*` branches.
- **Gatekeeper Lint & Diff Verification:** Every branch passes diff verification and `npm run lint` before committing or opening a GitHub PR.
- **Full Audit Log:** Complete timestamped execution trace recorded in [runs/night-shift.log](night-shift.log).
