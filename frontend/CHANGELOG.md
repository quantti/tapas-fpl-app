## [0.45.4](https://github.com/quantti/tapas-fpl-app/compare/v0.45.3...v0.45.4) (2026-12-07)


### Bug Fixes

* **chips:** sync histories for newly joined league members ([414aaeb](https://github.com/quantti/tapas-fpl-app/commit/414aaebe8f5c5a049ad2607e8e86448dc06dc3d1))
* **dashboard:** hide duplicate captains panel on mobile ([20fe960](https://github.com/quantti/tapas-fpl-app/commit/20fe9606ecaca5a3aa54c85978a264d9bc2dfbbd))
* **frontend:** configure league and owner display names ([9f32595](https://github.com/quantti/tapas-fpl-app/commit/9f32595c5156b7b7f0b37cd10b4680d20deec172))
* **security:** ignore env variants and bind dev database to localhost ([5e8af09](https://github.com/quantti/tapas-fpl-app/commit/5e8af0992207ff20b3db250b9df6de0e9e200dc2))
* **stats:** start the free transfer bank after initial squad selection ([e2fee98](https://github.com/quantti/tapas-fpl-app/commit/e2fee987eaa4aee3ecca25dbbae86efb5622689f))

## [0.45.3](https://github.com/quantti/tapas-fpl-app/compare/v0.45.2...v0.45.3) (2026-10-12)


### Bug Fixes

* prove incremental PFS rows and gate Points Against ([aa4ce30](https://github.com/quantti/tapas-fpl-app/commit/aa4ce30567a222be07d8c98efae3746e021ed7dd))

## [0.45.2](https://github.com/quantti/tapas-fpl-app/compare/v0.45.1...v0.45.2) (2026-09-18)


### Bug Fixes

* wait for earlier bench players and handle blank gameweeks in auto-subs ([413a21f](https://github.com/quantti/tapas-fpl-app/commit/413a21f7ecfafa409cc5ca6cbf57a720cd1d064b))

## [0.45.1](https://github.com/quantti/tapas-fpl-app/compare/v0.45.0...v0.45.1) (2026-09-15)


### Bug Fixes

* select standings rows directly and prevent mobile badge wrapping ([d343652](https://github.com/quantti/tapas-fpl-app/commit/d34365201ac70d2c4e947bebe2851842a8da9a3a))

# [0.45.0](https://github.com/quantti/tapas-fpl-app/compare/v0.44.0...v0.45.0) (2026-09-15)


### Features

* compare live standings gaps against selected manager ([132eced](https://github.com/quantti/tapas-fpl-app/commit/132eceddb040eecc8db134154ce19c45f453cf38))

# [0.44.0](https://github.com/quantti/tapas-fpl-app/compare/v0.43.0...v0.44.0) (2026-09-15)


### Features

* show live standings gap to leader and tighten mobile spacing ([be641c1](https://github.com/quantti/tapas-fpl-app/commit/be641c174e3336c69826584d83abfe6a37adbc8d))

# [0.43.0](https://github.com/quantti/tapas-fpl-app/compare/v0.42.0...v0.43.0) (2026-09-14)


### Bug Fixes

* preserve contrast throughout live badge animation ([b4e741e](https://github.com/quantti/tapas-fpl-app/commit/b4e741ebe0868e7074805e66ca614ab58367e73c))


### Features

* prepare guarded core sync handover ([ddfe9b4](https://github.com/quantti/tapas-fpl-app/commit/ddfe9b435b4b0fa2770f3db53be7ab49c9d12107))

# [0.42.0](https://github.com/quantti/tapas-fpl-app/compare/v0.41.0...v0.42.0) (2026-08-13)


### Features

* add pre-season countdown to Statistics and Analytics views ([8c6ef0c](https://github.com/quantti/tapas-fpl-app/commit/8c6ef0c3aa89c52976301d90a5c1936bed1edadc))

# [0.41.0](https://github.com/quantti/tapas-fpl-app/compare/v0.40.1...v0.41.0) (2026-08-13)


### Features

* previous season standings with relegated annotation ([497771d](https://github.com/quantti/tapas-fpl-app/commit/497771db4e109c4f03a320d8679738e775e690e1))

## [0.40.1](https://github.com/quantti/tapas-fpl-app/compare/v0.40.0...v0.40.1) (2026-08-13)


### Bug Fixes

* redesign relegated arrow to match emoji style, fix sizing ([b795081](https://github.com/quantti/tapas-fpl-app/commit/b7950814f0f5397c105744d639085011f1d8ff85))

# [0.40.0](https://github.com/quantti/tapas-fpl-app/compare/v0.39.0...v0.40.0) (2026-08-13)


### Features

* add relegated annotation with curved arrow to previous season standings ([d579b46](https://github.com/quantti/tapas-fpl-app/commit/d579b462586df58085f443faaab5d879473cf8fe))

# [0.39.0](https://github.com/quantti/tapas-fpl-app/compare/v0.38.2...v0.39.0) (2026-08-13)


### Bug Fixes

* Biome format in test-fixtures.ts and add league history E2E mock ([dff1679](https://github.com/quantti/tapas-fpl-app/commit/dff16793cf5212a3cf64cb49929b453a46a2abab))
* correct season IDs, league config, schema and pre-season standings ([a6d984e](https://github.com/quantti/tapas-fpl-app/commit/a6d984eca84c9a94b52ed887e824e01be867ce64))
* remove non-existent CSS class references in PreviousSeasonStandings ([f24c2a3](https://github.com/quantti/tapas-fpl-app/commit/f24c2a352ad2d33400b1b8e39722429871e8bfad))


### Features

* pre-season dashboard with season countdown and final standings ([86bab73](https://github.com/quantti/tapas-fpl-app/commit/86bab7311eff5e49a2e91d185716c09dff9f0a28))
* transition app to 2026/27 season ([5a4da1f](https://github.com/quantti/tapas-fpl-app/commit/5a4da1ffc8fb7c4921ee9c0b53c253cb13861e10))

## [0.38.2](https://github.com/quantti/tapas-fpl-app/compare/v0.38.1...v0.38.2) (2026-05-24)


### Bug Fixes

* add Referer and Origin headers to FPL proxy to reduce Cloudflare blocks ([5a41d4b](https://github.com/quantti/tapas-fpl-app/commit/5a41d4b04d1781ca3ce8c9a3f8f8b4147f628d54))

## [0.38.1](https://github.com/quantti/tapas-fpl-app/compare/v0.38.0...v0.38.1) (2026-04-23)


### Bug Fixes

* use per-fixture BPS for provisional bonus and handle DGW mixed states ([86fdebf](https://github.com/quantti/tapas-fpl-app/commit/86fdebff8e9fe07429f8735e779810fa06c9bd22))

# [0.38.0](https://github.com/quantti/tapas-fpl-app/compare/v0.37.1...v0.38.0) (2026-04-18)


### Bug Fixes

* replace findLast with reverse().find() for ES2022 compat ([c6bbffa](https://github.com/quantti/tapas-fpl-app/commit/c6bbffadb7968cff70f64f28527173cab65c5578))
* update dashboard visual snapshots for DGW display ([9ee4d83](https://github.com/quantti/tapas-fpl-app/commit/9ee4d8320f3a2df723e57771ce5f4827a14a4939))


### Features

* complete DGW support, fix modal points to match standings ([98501e4](https://github.com/quantti/tapas-fpl-app/commit/98501e438babf016966a1bd10356e426e400bd05))
* support double gameweeks in fixture map and consumer functions ([8282cf4](https://github.com/quantti/tapas-fpl-app/commit/8282cf4b07068e23df3840149a915eefaa3744d2))

## [0.37.1](https://github.com/quantti/tapas-fpl-app/compare/v0.37.0...v0.37.1) (2026-01-27)


### Bug Fixes

* **set-and-forget:** use correct data source and support late joiners ([259762b](https://github.com/quantti/tapas-fpl-app/commit/259762b074b6eb79d1f1da6fb114147c47067944))

# [0.37.0](https://github.com/quantti/tapas-fpl-app/compare/v0.36.3...v0.37.0) (2026-01-26)


### Bug Fixes

* **set-and-forget:** correct schema queries and add comprehensive test support ([a13c733](https://github.com/quantti/tapas-fpl-app/commit/a13c733cbf8fd30aa14a9bbdeda8a996c4420498)), closes [#9333ea](https://github.com/quantti/tapas-fpl-app/issues/9333ea)
* **set-and-forget:** correct schema queries and add comprehensive test support ([fc60fb3](https://github.com/quantti/tapas-fpl-app/commit/fc60fb302ac740022d7184c03d3bd75fc56b60cd)), closes [#9333ea](https://github.com/quantti/tapas-fpl-app/issues/9333ea)


### Features

* **set-and-forget:** add API endpoint and frontend component ([2326624](https://github.com/quantti/tapas-fpl-app/commit/2326624db4d98e3062b113560f7f04de7bbf6bf7))
* **set-and-forget:** implement TDD service with comprehensive tests ([8cad23a](https://github.com/quantti/tapas-fpl-app/commit/8cad23a766234097e6df18a72f7d598c5ee01c69))

## [0.36.3](https://github.com/quantti/tapas-fpl-app/compare/v0.36.2...v0.36.3) (2026-01-26)


### Bug Fixes

* **free-transfers:** join chip_usage table for accurate chip detection ([24da350](https://github.com/quantti/tapas-fpl-app/commit/24da350ddb37baf52a63ec58e8c4cd8c38f6e981))

## [0.36.2](https://github.com/quantti/tapas-fpl-app/compare/v0.36.1...v0.36.2) (2026-01-26)


### Bug Fixes

* **free-transfers:** add deadline awareness and safety checks ([00bee60](https://github.com/quantti/tapas-fpl-app/commit/00bee60d40adc6dd382a39071215d840b3057969))

## [0.36.1](https://github.com/quantti/tapas-fpl-app/compare/v0.36.0...v0.36.1) (2026-01-25)


### Bug Fixes

* **free-transfers:** correct wildcard/free hit +1 FT rule ([e7575f9](https://github.com/quantti/tapas-fpl-app/commit/e7575f94b11607736e2f406f4c418bd1f95bd418))

# [0.36.0](https://github.com/quantti/tapas-fpl-app/compare/v0.35.4...v0.36.0) (2026-01-25)


### Features

* **sync:** quick-sync manager history when deadline passes ([44b3a37](https://github.com/quantti/tapas-fpl-app/commit/44b3a3710be26854a346839b7839a48663f82c22))


### Reverts

* **free-transfers:** remove incorrect missing GW logic ([1bb33fc](https://github.com/quantti/tapas-fpl-app/commit/1bb33fc983e55bb7b20df686a7b56090f9041af9))

## [0.35.4](https://github.com/quantti/tapas-fpl-app/compare/v0.35.3...v0.35.4) (2026-01-25)


### Bug Fixes

* **free-transfers:** handle missing GW data when deadline passes ([7d3fb2a](https://github.com/quantti/tapas-fpl-app/commit/7d3fb2afb1b4321d15751cdad58a68b8dd3e6226))

## [0.35.3](https://github.com/quantti/tapas-fpl-app/compare/v0.35.2...v0.35.3) (2026-01-25)


### Bug Fixes

* **free-transfers:** show correct FT count after deadline passes ([877224d](https://github.com/quantti/tapas-fpl-app/commit/877224d31cf64603784724c835d41e3989795601))

## [0.35.2](https://github.com/quantti/tapas-fpl-app/compare/v0.35.1...v0.35.2) (2026-01-25)


### Bug Fixes

* **free-transfers:** correct FPL 2025/26 transfer rules implementation ([d01cc45](https://github.com/quantti/tapas-fpl-app/commit/d01cc4514000a2f4cbd6544ce2b1a0465ba54219))
* **free-transfers:** correct FPL rules - no special reset for hits ([9458789](https://github.com/quantti/tapas-fpl-app/commit/94587898c9419bf838077ce05921fe65641eedcb))

## [0.35.1](https://github.com/quantti/tapas-fpl-app/compare/v0.35.0...v0.35.1) (2026-01-20)


### Bug Fixes

* **game-scores:** reduce cache TTL and polling interval for fresher live data ([de9018c](https://github.com/quantti/tapas-fpl-app/commit/de9018c47f845061b7ab02ffe62c6053bf304b0d))

# [0.35.0](https://github.com/quantti/tapas-fpl-app/compare/v0.34.1...v0.35.0) (2026-01-20)


### Features

* **game-scores:** add goalkeeper saves to match events ([c5292d0](https://github.com/quantti/tapas-fpl-app/commit/c5292d0eb990edcb063f648198482dae97846753))

## [0.34.1](https://github.com/quantti/tapas-fpl-app/compare/v0.34.0...v0.34.1) (2026-01-20)


### Bug Fixes

* fall back to FPL API when backend returns empty data ([d5ba645](https://github.com/quantti/tapas-fpl-app/commit/d5ba645674ed2fca4d251a7cd726c3d8770dc3d1))

# [0.34.0](https://github.com/quantti/tapas-fpl-app/compare/v0.33.3...v0.34.0) (2026-01-17)


### Features

* **game-scores:** redesign Game Rewards to show match events ([e7ed350](https://github.com/quantti/tapas-fpl-app/commit/e7ed3501538a5a1338c6a93ab52818c8922ef81c))

## [0.33.3](https://github.com/quantti/tapas-fpl-app/compare/v0.33.2...v0.33.3) (2026-01-17)


### Bug Fixes

* **dashboard:** use live FPL data for current gameweek picks and transfers ([2a4e42e](https://github.com/quantti/tapas-fpl-app/commit/2a4e42eda085adbcb3a2ae2d5eea08fda3be3ab4))

## [0.33.2](https://github.com/quantti/tapas-fpl-app/compare/v0.33.1...v0.33.2) (2026-01-15)


### Bug Fixes

* **backend:** make rank nullable to handle NULL values in database ([ff6a093](https://github.com/quantti/tapas-fpl-app/commit/ff6a093fa1b98358e2b5f08c281a0515bc2c3f8b))

## [0.33.1](https://github.com/quantti/tapas-fpl-app/compare/v0.33.0...v0.33.1) (2026-01-15)


### Bug Fixes

* **backend:** run dashboard queries sequentially to avoid asyncpg error ([a933074](https://github.com/quantti/tapas-fpl-app/commit/a9330740b7a4e19033993ec4731a3cf7ac93ab7a))

# [0.33.0](https://github.com/quantti/tapas-fpl-app/compare/v0.32.1...v0.33.0) (2026-01-15)


### Bug Fixes

* **tests:** resolve additional TypeScript errors in test files ([f5e8f65](https://github.com/quantti/tapas-fpl-app/commit/f5e8f6572f6b405ecc27d1f132d54962ebe0fbfd))
* **tests:** resolve TypeScript errors after enabling type checking ([3548b12](https://github.com/quantti/tapas-fpl-app/commit/3548b12060b12b031d16d5ae949060f22ca09114))


### Features

* add cumulative transfer cost tracking (total_hits_cost) ([88d5383](https://github.com/quantti/tapas-fpl-app/commit/88d53837dfaf78a30f3ed9875f3b497694f0541e))
* **backend:** add dashboard consolidation endpoint ([9973663](https://github.com/quantti/tapas-fpl-app/commit/997366341b4e89e5fcc48945f4cf4c2c9ba18850))
* **frontend:** add useLeagueDashboard hook for consolidated dashboard data ([e3cee8d](https://github.com/quantti/tapas-fpl-app/commit/e3cee8da4c78e35262aab2aa3d25ad3ef0528f84))

## [0.32.1](https://github.com/quantti/tapas-fpl-app/compare/v0.32.0...v0.32.1) (2026-01-13)


### Bug Fixes

* **backend:** parse news_added ISO datetime string for player sync ([8bf1062](https://github.com/quantti/tapas-fpl-app/commit/8bf1062dc2ab587443a694b8ec314bd8eec6ac6a))

# [0.32.0](https://github.com/quantti/tapas-fpl-app/compare/v0.31.3...v0.32.0) (2026-01-13)


### Bug Fixes

* **backend:** initialize app.db pool in scheduled_update ([b67ac31](https://github.com/quantti/tapas-fpl-app/commit/b67ac31d57390820e761fa0821567b561d0d68ad))


### Features

* **backend:** sync all player stats from FPL bootstrap API ([45588d7](https://github.com/quantti/tapas-fpl-app/commit/45588d792ee4d4b9cde78f68220daa3a694a5628))

## [0.31.3](https://github.com/quantti/tapas-fpl-app/compare/v0.31.2...v0.31.3) (2026-01-12)


### Bug Fixes

* **backend:** run DB queries sequentially to avoid asyncpg error ([a501475](https://github.com/quantti/tapas-fpl-app/commit/a5014751149cf6b0da6ad2f73b607eabf4cc7b3f))

## [0.31.2](https://github.com/quantti/tapas-fpl-app/compare/v0.31.1...v0.31.2) (2026-01-12)


### Bug Fixes

* **backend:** run DB queries sequentially to avoid asyncpg error ([257e317](https://github.com/quantti/tapas-fpl-app/commit/257e317d1b6ea2d55d316d93ee6dbef37f26aad9))

## [0.31.1](https://github.com/quantti/tapas-fpl-app/compare/v0.31.0...v0.31.1) (2026-01-12)


### Bug Fixes

* **backend:** make recommendations fully DB-driven ([7fe7417](https://github.com/quantti/tapas-fpl-app/commit/7fe741745367a683b79586d3da6b0d1ed760bef7))

# [0.31.0](https://github.com/quantti/tapas-fpl-app/compare/v0.30.1...v0.31.0) (2026-01-12)


### Bug Fixes

* **backend:** add missing cachetools to uv.lock ([9de8fe8](https://github.com/quantti/tapas-fpl-app/commit/9de8fe8d95f35522b517f9abc53713cb907f8fd6))
* **backend:** add shared bootstrap cache to prevent OOM ([bba2ea7](https://github.com/quantti/tapas-fpl-app/commit/bba2ea7dba284b793dd37ad33c3573a4a41f124c))
* **backend:** increase VM memory to 512MB to prevent OOM crashes ([bc7f9bb](https://github.com/quantti/tapas-fpl-app/commit/bc7f9bb60386624f6fb08b302a05bd1a787048e9))
* **frontend:** add missing recommendations API mock for E2E tests ([4b2efd8](https://github.com/quantti/tapas-fpl-app/commit/4b2efd88d0c4ee99a768c99de10ab7af0909a970))


### Features

* **backend:** add league ownership data pipeline ([2a66cab](https://github.com/quantti/tapas-fpl-app/commit/2a66cab23d41f76aa033468df00250db13585403))
* **backend:** add missing FplApiClient methods for recommendations ([029d77d](https://github.com/quantti/tapas-fpl-app/commit/029d77dc996728d60198101a41b348b9efa82099))

## [0.30.1](https://github.com/quantti/tapas-fpl-app/compare/v0.30.0...v0.30.1) (2026-01-12)


### Bug Fixes

* **backend:** resolve fixtures API runtime errors ([001b4d8](https://github.com/quantti/tapas-fpl-app/commit/001b4d860724c7a92504e43b42bd2355d1906077))

# [0.30.0](https://github.com/quantti/tapas-fpl-app/compare/v0.29.0...v0.30.0) (2026-01-12)


### Features

* **backend:** add fixtures REST API endpoints ([0bed514](https://github.com/quantti/tapas-fpl-app/commit/0bed514bd53ffdb0c151be552356ce017570c9a4))

# [0.29.0](https://github.com/quantti/tapas-fpl-app/compare/v0.28.0...v0.29.0) (2026-01-11)


### Bug Fixes

* **backend:** JSON-encode stats field for asyncpg JSONB insert ([23d0924](https://github.com/quantti/tapas-fpl-app/commit/23d0924e6d2d806b346c3c031c23af5a22e4cd85))
* **backend:** use composite PK for fixture table multi-season support ([d8990c9](https://github.com/quantti/tapas-fpl-app/commit/d8990c98f34e06beadcb78245ec4016e24b83eb8))


### Features

* **backend:** add fixture difficulty rating to recommendations ([7886ceb](https://github.com/quantti/tapas-fpl-app/commit/7886ceb40e91dd990cb398af878b9f2917dafa32))
* **backend:** add fixture sync to scheduled updates ([4304fcf](https://github.com/quantti/tapas-fpl-app/commit/4304fcf58a0e0a7ef7db31be013a156e6eb560f0))
* **backend:** add recommendations API endpoint ([3719172](https://github.com/quantti/tapas-fpl-app/commit/37191724fec1f63d4c1c395560dea9189a33a953))
* **backend:** implement recommendations scoring service ([8e08659](https://github.com/quantti/tapas-fpl-app/commit/8e0865943ff68d4132dda358e56ca108228789f8))

# [0.28.0](https://github.com/quantti/tapas-fpl-app/compare/v0.27.2...v0.28.0) (2026-01-11)


### Bug Fixes

* **frontend:** fix SPA routing and apply code review feedback ([189f99b](https://github.com/quantti/tapas-fpl-app/commit/189f99b75b0bf7354eacb9d79f1765602f04d4d6))


### Features

* **frontend:** add live match stats to PlayerDetails modal ([4b39f40](https://github.com/quantti/tapas-fpl-app/commit/4b39f40d877ac485817ac47585400e90917f4507))


### Performance Improvements

* **frontend:** fix live points update and optimize ManagerModal ([f4d3906](https://github.com/quantti/tapas-fpl-app/commit/f4d3906518e1b071e4c70e7638ec1ed43d211ae8))

## [0.27.2](https://github.com/quantti/tapas-fpl-app/compare/v0.27.1...v0.27.2) (2026-01-11)


### Bug Fixes

* **backend:** convert all Decimal fields to float in xG calculations ([110d2d0](https://github.com/quantti/tapas-fpl-app/commit/110d2d077a52bd7399b83dd121019b50a55e17e5))
* **backend:** handle None values in total_points field ([e1659d7](https://github.com/quantti/tapas-fpl-app/commit/e1659d7029545dd957fb9608be272db17bd5207a))

## [0.27.1](https://github.com/quantti/tapas-fpl-app/compare/v0.27.0...v0.27.1) (2026-01-11)


### Bug Fixes

* **backend:** convert Decimal to float in xG calculations ([d58b6c2](https://github.com/quantti/tapas-fpl-app/commit/d58b6c2351d2f61c3b0d6c22d3f7ab436eb4ef06))

# [0.27.0](https://github.com/quantti/tapas-fpl-app/compare/v0.26.1...v0.27.0) (2026-01-11)


### Bug Fixes

* **backend:** skip team sync in bootstrap-only mode ([fd63dee](https://github.com/quantti/tapas-fpl-app/commit/fd63dee5ab9ef2e3c0667f04573217b0454bb2bf))


### Features

* **backend:** implement and integrate Tier 3 xG metrics ([15de2a8](https://github.com/quantti/tapas-fpl-app/commit/15de2a893f5eb5225d2bf966d181b1b0d296a536))
* **frontend:** integrate Tier 3 xG metrics in H2H comparison ([0ab502b](https://github.com/quantti/tapas-fpl-app/commit/0ab502b16a665745b856b9835225277c85b8bdaa))

## [0.26.1](https://github.com/quantti/tapas-fpl-app/compare/v0.26.0...v0.26.1) (2026-01-11)


### Bug Fixes

* **backend:** fix League Rank and World Template in H2H comparison ([8b13664](https://github.com/quantti/tapas-fpl-app/commit/8b13664c860c1c8a9cb7357322a9e226fe71c191))

# [0.26.0](https://github.com/quantti/tapas-fpl-app/compare/v0.25.1...v0.26.0) (2026-01-10)


### Bug Fixes

* **backend:** correct default league ID in collect_manager_snapshots ([80fceb7](https://github.com/quantti/tapas-fpl-app/commit/80fceb7f38b67315034b6d5e1baa5fdd02b909a6))
* **backend:** correct hits count and add league rank to sync ([d7b91e8](https://github.com/quantti/tapas-fpl-app/commit/d7b91e82121880400e030303848d98ca0fedda45))
* **backend:** correct transfers_cost sign check for hits detection ([eedfad5](https://github.com/quantti/tapas-fpl-app/commit/eedfad551c8251d25cdf07fc56171c989b2539d3))
* **backend:** get captain points from player_fixture_stats ([884ea47](https://github.com/quantti/tapas-fpl-app/commit/884ea47a1cc19061461bb24cea0ba28cddce5ff9))
* **InfoTooltip:** add button reset styles for production build ([0d32782](https://github.com/quantti/tapas-fpl-app/commit/0d327820bf75e741bc7808764501e37c2945e9cb))


### Features

* **backend:** add bulk manager snapshot collection script ([7bfc928](https://github.com/quantti/tapas-fpl-app/commit/7bfc9286a9eca622ec38032dd8bbe09960ed9c19))
* **backend:** add manager snapshots to scheduled updates ([5931418](https://github.com/quantti/tapas-fpl-app/commit/593141846701b54c0238496249c381e66d308b56))

## [0.25.1](https://github.com/quantti/tapas-fpl-app/compare/v0.25.0...v0.25.1) (2026-01-10)


### Bug Fixes

* **tests:** add missing backend API mocks for league stats and positions ([1588b3c](https://github.com/quantti/tapas-fpl-app/commit/1588b3cc386338ae81f053085c6c43e6eddf15ba))
* **tests:** use deterministic mock data and regenerate snapshots ([236a3b9](https://github.com/quantti/tapas-fpl-app/commit/236a3b95d0861c556b28678b7d8d1b1a9bfa7ab7))
* **tests:** use production build for E2E tests ([5dcf6a9](https://github.com/quantti/tapas-fpl-app/commit/5dcf6a9618c29858c6cfc100e55421e5999ae933))

# [0.25.0](https://github.com/quantti/tapas-fpl-app/compare/v0.24.1...v0.25.0) (2026-01-09)


### Bug Fixes

* address code review findings for Tier 2 analytics ([1be9853](https://github.com/quantti/tapas-fpl-app/commit/1be98539aee502d11d72257c9551b76561630071))
* **backend:** address code review findings for league stats ([4bc3100](https://github.com/quantti/tapas-fpl-app/commit/4bc3100af7da8403a13132ce615a6f11b869c158))
* prevent memory leak from ReactQueryDevtools in vercel dev ([edec615](https://github.com/quantti/tapas-fpl-app/commit/edec61506ab338a525a33ca4c4f2bbf02ea7749b))


### Features

* **backend:** add captain differential details with player names ([977b328](https://github.com/quantti/tapas-fpl-app/commit/977b32853e7ca1409dcfa73cfa134260fa61a556))
* **backend:** add head-to-head manager comparison endpoint ([c8df347](https://github.com/quantti/tapas-fpl-app/commit/c8df34759c32f6b8c7792c5e8ee2f094b11a5918))
* **frontend:** add query hooks for backend history endpoints ([dc7fa1a](https://github.com/quantti/tapas-fpl-app/commit/dc7fa1aa7c309bad06ff3b3d54a9c31b904429cb))
* **frontend:** integrate head-to-head comparison with backend API ([c2d7db3](https://github.com/quantti/tapas-fpl-app/commit/c2d7db3434209b1c1ed1d729959d2337fabe195c))
* **head-to-head:** add Tier 2 analytics with InfoTooltip ([997595c](https://github.com/quantti/tapas-fpl-app/commit/997595c1b604c39b7f22bbc18ba92322bb14c036))

## [0.24.1](https://github.com/quantti/tapas-fpl-app/compare/v0.24.0...v0.24.1) (2026-01-08)


### Bug Fixes

* **backend:** resolve code review issues in history service ([f7555e0](https://github.com/quantti/tapas-fpl-app/commit/f7555e0d729d0add0e95e24fb61a2e0f2667950b))
* **frontend:** add browser headers to FPL proxy and SPA rewrites ([f132259](https://github.com/quantti/tapas-fpl-app/commit/f13225979887841150fef19ef4d2ef44b23f7959))
* restore SPA routing and improve local dev compatibility ([9cefd9a](https://github.com/quantti/tapas-fpl-app/commit/9cefd9a7ac8f59d39415feded4bff5efa486b3b3))

# [0.24.0](https://github.com/quantti/tapas-fpl-app/compare/v0.23.3...v0.24.0) (2026-01-07)


### Features

* **backend:** add scheduled updates infrastructure ([b60aca0](https://github.com/quantti/tapas-fpl-app/commit/b60aca0ec01d3a7452df9eed30c40564b282656f))

## [0.23.3](https://github.com/quantti/tapas-fpl-app/compare/v0.23.2...v0.23.3) (2026-01-06)


### Bug Fixes

* enable TanStack Query retries for manager data fetching ([987152c](https://github.com/quantti/tapas-fpl-app/commit/987152c7b3160c254302cbc7b12d3dd2d39abfef))

## [0.23.2](https://github.com/quantti/tapas-fpl-app/compare/v0.23.1...v0.23.2) (2026-01-06)


### Bug Fixes

* **tests:** regenerate snapshots with Docker for CI consistency ([4e211a2](https://github.com/quantti/tapas-fpl-app/commit/4e211a2a1bcc784e2f18abdd17cd9105f61f6bc4))

## [0.23.1](https://github.com/quantti/tapas-fpl-app/compare/v0.23.0...v0.23.1) (2026-01-06)


### Bug Fixes

* **tests:** correct API route patterns in E2E test fixtures ([aa02995](https://github.com/quantti/tapas-fpl-app/commit/aa02995420d9a1a2b69244e9f29da038834ba6f6))

# [0.23.0](https://github.com/quantti/tapas-fpl-app/compare/v0.22.0...v0.23.0) (2026-01-06)


### Features

* **chips:** integrate frontend with backend chips API ([938911b](https://github.com/quantti/tapas-fpl-app/commit/938911bb243c3ef34e18ef802311e32f30abdadc))

# [0.22.0](https://github.com/quantti/tapas-fpl-app/compare/v0.21.0...v0.22.0) (2026-01-06)


### Bug Fixes

* **points-against:** correct database PK and collection bugs ([496a9d5](https://github.com/quantti/tapas-fpl-app/commit/496a9d5b15e406f7ede8331761c41b6027e379b9))


### Features

* **chips:** integrate frontend with backend chips API ([d157c6d](https://github.com/quantti/tapas-fpl-app/commit/d157c6debca431df198e5979577628449a488478))

# [0.22.0](https://github.com/quantti/tapas-fpl-app/compare/v0.21.0...v0.22.0) (2026-01-06)


### Bug Fixes

* **points-against:** correct database PK and collection bugs ([496a9d5](https://github.com/quantti/tapas-fpl-app/commit/496a9d5b15e406f7ede8331761c41b6027e379b9))


### Features

* **chips:** integrate frontend with backend chips API ([d157c6d](https://github.com/quantti/tapas-fpl-app/commit/d157c6debca431df198e5979577628449a488478))

# [0.21.0](https://github.com/quantti/tapas-fpl-app/compare/v0.20.0...v0.21.0) (2026-01-05)


### Bug Fixes

* **backend:** update chip_usage migration to replace old table ([de57db2](https://github.com/quantti/tapas-fpl-app/commit/de57db26cd60cead0a798579dfc15c741821eefd))


### Features

* **backend:** add chip_usage schema for Chips Remaining feature ([4ea368e](https://github.com/quantti/tapas-fpl-app/commit/4ea368e326be1b9b988a281e6241ba7288a6c397))
* **backend:** add on-demand chip sync from FPL API ([5febb86](https://github.com/quantti/tapas-fpl-app/commit/5febb864e9e3af888a224271f396380d1266759e))
* **backend:** implement chips remaining service and API endpoints ([4c25117](https://github.com/quantti/tapas-fpl-app/commit/4c2511766fc9740c3bbf658b80b8fd264f21396d))

# [0.20.0](https://github.com/quantti/tapas-fpl-app/compare/v0.19.0...v0.20.0) (2026-01-05)


### Bug Fixes

* **queries:** resolve query key collision between usePositionBreakdown and useHistoricalData ([59c6a94](https://github.com/quantti/tapas-fpl-app/commit/59c6a94769a60de80eaccb84f148ce8a3a032120))


### Features

* **backend:** store player fixture stats during data collection ([146dbf5](https://github.com/quantti/tapas-fpl-app/commit/146dbf512ca752656d1dd1632b39639a52bc2599))

# [0.20.0](https://github.com/quantti/tapas-fpl-app/compare/v0.19.0...v0.20.0) (2026-01-05)


### Bug Fixes

* **queries:** resolve query key collision between usePositionBreakdown and useHistoricalData


### Refactor

* **components:** create unified CardRow component with CSS Grid
  - Consistent row styling across 6 cards (BenchPoints, CaptainSuccess, StatsCards, ChipsRemaining, FreeTransfers, GameweekDetails)
  - Add color gradient for Free Transfers (1 FT gray → 5 FT gold)
  - Add WCAG AA compliant `--color-gold` CSS variable
  - Add chevron hover animation for clickable rows
  - Remove deprecated RankedRow component


### Chore

* **analytics:** temporarily hide Points Against card (no data yet)


# [0.19.0](https://github.com/quantti/tapas-fpl-app/compare/v0.18.1...v0.19.0) (2026-01-03)


### Bug Fixes

* **useFplData:** subtract bank from squad value ([c855b25](https://github.com/quantti/tapas-fpl-app/commit/c855b2505839f076902ae4e07d670bf0b2820c45))


### Features

* **backend:** add Points Against API with data collection ([7889439](https://github.com/quantti/tapas-fpl-app/commit/7889439641255d50563b6fd4dbcf342e80d67793))
* **dev:** add local development script with backend + frontend ([3a7d44e](https://github.com/quantti/tapas-fpl-app/commit/3a7d44edcfd3d325ddef1dcaf86c6dfca5f77e13))
* **dev:** add start:prod script and document local development ([cddbc30](https://github.com/quantti/tapas-fpl-app/commit/cddbc3022dcac902000b737b13dc52ee225f9206))
* **frontend:** add Points Against card to Analytics view ([ebd3bd6](https://github.com/quantti/tapas-fpl-app/commit/ebd3bd6cdc963662d523bca4833a0bb1e2f4ca33))

## [0.18.1](https://github.com/quantti/tapas-fpl-app/compare/v0.18.0...v0.18.1) (2026-01-03)


### Bug Fixes

* use relative import for config module ([14c0d54](https://github.com/quantti/tapas-fpl-app/commit/14c0d5419a11caffda1f9be8a5a358df23039c67))

# [0.18.0](https://github.com/quantti/tapas-fpl-app/compare/v0.17.0...v0.18.0) (2026-01-03)


### Bug Fixes

* **FplUpdating:** correct message timing reference ([959ecd7](https://github.com/quantti/tapas-fpl-app/commit/959ecd7bbb36ee607a4dc075deb2e6ce0d0a62ef))


### Features

* **backend:** add local dev setup for points against feature ([f3f3bf2](https://github.com/quantti/tapas-fpl-app/commit/f3f3bf263e4c7d758cb93f81c7799187b7d00569))

# [0.17.0](https://github.com/quantti/tapas-fpl-app/compare/v0.16.3...v0.17.0) (2026-01-02)


### Features

* **h2h:** add squad overlap, differentials, and gameweek extremes ([914ee71](https://github.com/quantti/tapas-fpl-app/commit/914ee71969c919e4f33392b23b9ff0b067bcdf3a))

## [0.17.1](https://github.com/quantti/tapas-fpl-app/compare/v0.17.0...v0.17.1) (2026-01-02)


### Bug Fixes

* **h2h:** align template overlap boxes and add subtitle ([7f9a19b](https://github.com/quantti/tapas-fpl-app/commit/7f9a19b5b3c5d9c8aa29a9eba4fe400a7f8d10e5))

# [0.17.0](https://github.com/quantti/tapas-fpl-app/compare/v0.16.2...v0.17.0) (2026-01-02)


### Features

* **h2h:** add world template team comparison ([aab42fa](https://github.com/quantti/tapas-fpl-app/commit/aab42faf7dc5ad6d8e48470bf3a9f285ae4ee662))

## [0.16.2](https://github.com/quantti/tapas-fpl-app/compare/v0.16.1...v0.16.2) (2026-01-02)


### Bug Fixes

* **tests:** update flaky test to look for Finance card ([b75afab](https://github.com/quantti/tapas-fpl-app/commit/b75afabb957b8823421e9a5c9f25f716fb982fb4))

## [0.16.1](https://github.com/quantti/tapas-fpl-app/compare/v0.16.0...v0.16.1) (2026-01-02)


### Bug Fixes

* **header:** make logo clickable to navigate to dashboard ([a3a28e0](https://github.com/quantti/tapas-fpl-app/commit/a3a28e0b21a22b101c81057e4d0f319a34110289))
* **release:** update version script to use releases.ts ([fcb8f24](https://github.com/quantti/tapas-fpl-app/commit/fcb8f243c2c9f1781a9b9e5da72eef7d55352403))

# [0.16.0](https://github.com/quantti/tapas-fpl-app/compare/v0.15.1...v0.16.0) (2026-01-02)


### Bug Fixes

* **analytics:** improve error handling and add missing tests ([52f5cff](https://github.com/quantti/tapas-fpl-app/commit/52f5cffcc03a2f5a4e617b10ca28354f08800c75))
* **head-to-head:** prevent scroll jump and auto-scroll to comparison ([ce6267a](https://github.com/quantti/tapas-fpl-app/commit/ce6267ad6ae7110c4541524bca1cf6108075f7dd))
* **queries:** handle only 404 errors in useHistoricalData ([5b5fc8b](https://github.com/quantti/tapas-fpl-app/commit/5b5fc8b9fad4da46973f97462fe95b052d035a83))


### Features

* **analytics:** add head-to-head manager comparison ([5c19591](https://github.com/quantti/tapas-fpl-app/commit/5c195912fd1523ffdeaf8800f37574bb6247a270))

## [1.1.1](https://github.com/quantti/tapas-fpl-app/compare/v1.1.0...v1.1.1) (2026-01-02)


### Bug Fixes

* filter undefined values from managerDetails to prevent Statistics crash on reload ([3b4a49d](https://github.com/quantti/tapas-fpl-app/commit/3b4a49d3ab72e4207d72f72aface3ff743af3fbc))

# [1.1.0](https://github.com/quantti/tapas-fpl-app/compare/v1.0.0...v1.1.0) (2026-01-02)


### Bug Fixes

* **Account:** add validation error states for manager ID input ([647b2a4](https://github.com/quantti/tapas-fpl-app/commit/647b2a4e294044268ba078700153c18f60c2460a))
* add defensive check for missing fixture stats array ([610cb8b](https://github.com/quantti/tapas-fpl-app/commit/610cb8be32ae54d7a18a25d655d8a3878d9b480d))
* add missing EntryPicksResponse type export for positionBreakdownUtils ([627aa8d](https://github.com/quantti/tapas-fpl-app/commit/627aa8da728855e51df4963d801ecfb398992e6d))
* **ci:** add format:check script for CI pipeline ([66e9a6c](https://github.com/quantti/tapas-fpl-app/commit/66e9a6c0e1f61119675c4a2d2247880d7be8ee94))
* improve Free Transfers calculation accuracy ([0f20f32](https://github.com/quantti/tapas-fpl-app/commit/0f20f32514fca235e57d2a1a182afb45f5249cf9))
* **modal:** use reactive live data for real-time player score updates ([ca9451e](https://github.com/quantti/tapas-fpl-app/commit/ca9451ef143ea76d2543f0df6479834a768403a5))
* **PitchPlayer:** rename -bench modifier to bench for CSS types compatibility ([2460587](https://github.com/quantti/tapas-fpl-app/commit/2460587576ffd1c92a11ecea5f224f97e312354d))
* reduce bootstrap-static cache TTL from 6h to 5min ([61665df](https://github.com/quantti/tapas-fpl-app/commit/61665df4175469a39e3b63b71505e2aa042bb061))
* remove double hit deduction from live GW points ([a3f3e3b](https://github.com/quantti/tapas-fpl-app/commit/a3f3e3bb7c87c1dd79f8cd0bf48766d797d85b0e))
* rename format scripts for consistency ([0637ce2](https://github.com/quantti/tapas-fpl-app/commit/0637ce2997f8adc4f1a46709e61122bc96ebc8b2))
* resolve TypeScript error with dynamic CSS module access ([5990ed0](https://github.com/quantti/tapas-fpl-app/commit/5990ed045ee07e06f9838a25cdf8055c389eb331))
* resolve TypeScript errors from CI ([c59d773](https://github.com/quantti/tapas-fpl-app/commit/c59d77343efcb4eed2436d36a7632bea45a008fb))
* show remaining FT and hide arrows when GW hasn't started ([d9d9219](https://github.com/quantti/tapas-fpl-app/commit/d9d9219d5b786b6d7cf9b5dea2b094d553a55caa))
* use explicit property declarations for FplApiError class ([bdf678e](https://github.com/quantti/tapas-fpl-app/commit/bdf678e0f69461a57a1db15d37415e180649cbaf))


### Features

* **a11y:** add accessibility testing and fix color contrast issues ([dcc9d8f](https://github.com/quantti/tapas-fpl-app/commit/dcc9d8f5c6f767ecd086ea9bd2cdbd65d9b82968))
* add Account page with manager ID cookie storage ([557ef7b](https://github.com/quantti/tapas-fpl-app/commit/557ef7b18d2ab98452f0003e8bef0678822de9ba))
* add changelog page with release notes automation ([efc6a25](https://github.com/quantti/tapas-fpl-app/commit/efc6a257477097196d665a05253328de2f1d84f6))
* add footer with copyright ([8743698](https://github.com/quantti/tapas-fpl-app/commit/8743698209c67e1371e2f5050354ad6b05dbe5d7))
* add GDPR cookie consent banner ([2a113de](https://github.com/quantti/tapas-fpl-app/commit/2a113de7ab0a5a2c5dd102726958221bd1c72b33))
* add graceful error handling for FPL API 503 responses ([70bc8c2](https://github.com/quantti/tapas-fpl-app/commit/70bc8c29c438cf36f102f4d40c1dc2b9f3080d26))
* add league recalculation warning banner ([8c84acc](https://github.com/quantti/tapas-fpl-app/commit/8c84accc43a2c35133ad6701939db5dc4d81d0ad))
* add live provisional bonus to GameRewards component ([bd80e18](https://github.com/quantti/tapas-fpl-app/commit/bd80e18e45e01c0ad3733b1ef3b8f78348f0b608))
* add player modal with history enhancements ([0f3bca0](https://github.com/quantti/tapas-fpl-app/commit/0f3bca003a235ac8a238773e659fd63d524e1176))
* add release notification banner ([eb82b7f](https://github.com/quantti/tapas-fpl-app/commit/eb82b7f75a602dba6f98bc9665e8bd665b3a2cfb))
* add roadmap page and fix layout consistency ([84454fb](https://github.com/quantti/tapas-fpl-app/commit/84454fb69a83d52ae8d6f1716a9ddeab05f79566))
* **dashboard:** add Game Rewards card with bonus and DefCon points ([ea29cee](https://github.com/quantti/tapas-fpl-app/commit/ea29cee9777e982711a30f32bd7b16e9ca8250b2))
* **live:** add local auto-substitution calculation ([fabaa46](https://github.com/quantti/tapas-fpl-app/commit/fabaa46d3db78bea0c2ccc9d1793f248cb95759f))
* **PersonalStats:** add position breakdown showing points by GK/DEF/MID/FWD ([900a91d](https://github.com/quantti/tapas-fpl-app/commit/900a91dc116e61791d62ae2456949829dc113f91))
* **statistics:** add Free Transfers Tracker card ([e530396](https://github.com/quantti/tapas-fpl-app/commit/e5303960e22d898ac7659331fdfb81411d889129))

# [0.14.0](https://github.com/quantti/tapas-fpl-app/compare/v0.13.0...v0.14.0) (2026-01-02)


### Bug Fixes

* **Account:** add validation error states for manager ID input ([647b2a4](https://github.com/quantti/tapas-fpl-app/commit/647b2a4e294044268ba078700153c18f60c2460a))
* add missing EntryPicksResponse type export for positionBreakdownUtils ([627aa8d](https://github.com/quantti/tapas-fpl-app/commit/627aa8da728855e51df4963d801ecfb398992e6d))
* resolve TypeScript error with dynamic CSS module access ([5990ed0](https://github.com/quantti/tapas-fpl-app/commit/5990ed045ee07e06f9838a25cdf8055c389eb331))


### Features

* add Account page with manager ID cookie storage ([557ef7b](https://github.com/quantti/tapas-fpl-app/commit/557ef7b18d2ab98452f0003e8bef0678822de9ba))
* add GDPR cookie consent banner ([2a113de](https://github.com/quantti/tapas-fpl-app/commit/2a113de7ab0a5a2c5dd102726958221bd1c72b33))
* add player modal with history enhancements ([0f3bca0](https://github.com/quantti/tapas-fpl-app/commit/0f3bca003a235ac8a238773e659fd63d524e1176))
* add release notification banner ([eb82b7f](https://github.com/quantti/tapas-fpl-app/commit/eb82b7f75a602dba6f98bc9665e8bd665b3a2cfb))
* **PersonalStats:** add position breakdown showing points by GK/DEF/MID/FWD ([900a91d](https://github.com/quantti/tapas-fpl-app/commit/900a91dc116e61791d62ae2456949829dc113f91))

# [0.14.0](https://github.com/quantti/tapas-fpl-app/compare/v0.13.0...v0.14.0) (2026-01-02)


### Bug Fixes

* **Account:** add validation error states for manager ID input ([647b2a4](https://github.com/quantti/tapas-fpl-app/commit/647b2a4e294044268ba078700153c18f60c2460a))
* resolve TypeScript error with dynamic CSS module access ([5990ed0](https://github.com/quantti/tapas-fpl-app/commit/5990ed045ee07e06f9838a25cdf8055c389eb331))


### Features

* add Account page with manager ID cookie storage ([557ef7b](https://github.com/quantti/tapas-fpl-app/commit/557ef7b18d2ab98452f0003e8bef0678822de9ba))
* add GDPR cookie consent banner ([2a113de](https://github.com/quantti/tapas-fpl-app/commit/2a113de7ab0a5a2c5dd102726958221bd1c72b33))
* add player modal with history enhancements ([0f3bca0](https://github.com/quantti/tapas-fpl-app/commit/0f3bca003a235ac8a238773e659fd63d524e1176))
* add release notification banner ([eb82b7f](https://github.com/quantti/tapas-fpl-app/commit/eb82b7f75a602dba6f98bc9665e8bd665b3a2cfb))
* **PersonalStats:** add position breakdown showing points by GK/DEF/MID/FWD ([900a91d](https://github.com/quantti/tapas-fpl-app/commit/900a91dc116e61791d62ae2456949829dc113f91))

# [0.14.0](https://github.com/quantti/tapas-fpl-app/compare/v0.13.0...v0.14.0) (2026-01-01)


### Bug Fixes

* resolve TypeScript error with dynamic CSS module access ([5990ed0](https://github.com/quantti/tapas-fpl-app/commit/5990ed045ee07e06f9838a25cdf8055c389eb331))


### Features

* add GDPR cookie consent banner ([2a113de](https://github.com/quantti/tapas-fpl-app/commit/2a113de7ab0a5a2c5dd102726958221bd1c72b33))
* add player modal with history enhancements ([0f3bca0](https://github.com/quantti/tapas-fpl-app/commit/0f3bca003a235ac8a238773e659fd63d524e1176))
* add release notification banner ([eb82b7f](https://github.com/quantti/tapas-fpl-app/commit/eb82b7f75a602dba6f98bc9665e8bd665b3a2cfb))

# [0.14.0](https://github.com/quantti/tapas-fpl-app/compare/v0.13.0...v0.14.0) (2025-12-31)


### Features

* add GDPR cookie consent banner ([2a113de](https://github.com/quantti/tapas-fpl-app/commit/2a113de7ab0a5a2c5dd102726958221bd1c72b33))
* add player modal with history enhancements ([0f3bca0](https://github.com/quantti/tapas-fpl-app/commit/0f3bca003a235ac8a238773e659fd63d524e1176))
* add release notification banner ([eb82b7f](https://github.com/quantti/tapas-fpl-app/commit/eb82b7f75a602dba6f98bc9665e8bd665b3a2cfb))

# [0.14.0](https://github.com/quantti/tapas-fpl-app/compare/v0.13.0...v0.14.0) (2025-12-31)


### Features

* add GDPR cookie consent banner ([2a113de](https://github.com/quantti/tapas-fpl-app/commit/2a113de7ab0a5a2c5dd102726958221bd1c72b33))
* add player modal with history enhancements ([0f3bca0](https://github.com/quantti/tapas-fpl-app/commit/0f3bca003a235ac8a238773e659fd63d524e1176))
* add release notification banner ([eb82b7f](https://github.com/quantti/tapas-fpl-app/commit/eb82b7f75a602dba6f98bc9665e8bd665b3a2cfb))

# [0.14.0](https://github.com/quantti/tapas-fpl-app/compare/v0.13.0...v0.14.0) (2025-12-31)


### Features

* add GDPR cookie consent banner ([2a113de](https://github.com/quantti/tapas-fpl-app/commit/2a113de7ab0a5a2c5dd102726958221bd1c72b33))
* add player modal with history enhancements ([0f3bca0](https://github.com/quantti/tapas-fpl-app/commit/0f3bca003a235ac8a238773e659fd63d524e1176))
* add release notification banner ([eb82b7f](https://github.com/quantti/tapas-fpl-app/commit/eb82b7f75a602dba6f98bc9665e8bd665b3a2cfb))

# [0.13.0](https://github.com/quantti/tapas-fpl-app/compare/v0.12.0...v0.13.0) (2025-12-31)


### Bug Fixes

* **modal:** use reactive live data for real-time player score updates ([ca9451e](https://github.com/quantti/tapas-fpl-app/commit/ca9451ef143ea76d2543f0df6479834a768403a5))


### Features

* add changelog page with release notes automation ([efc6a25](https://github.com/quantti/tapas-fpl-app/commit/efc6a257477097196d665a05253328de2f1d84f6))

# [0.12.0](https://github.com/quantti/tapas-fpl-app/compare/v0.11.1...v0.12.0) (2025-12-30)


### Features

* add league recalculation warning banner ([8c84acc](https://github.com/quantti/tapas-fpl-app/commit/8c84accc43a2c35133ad6701939db5dc4d81d0ad))

## [0.11.1](https://github.com/quantti/tapas-fpl-app/compare/v0.11.0...v0.11.1) (2025-12-30)


### Bug Fixes

* resolve TypeScript errors from CI ([c59d773](https://github.com/quantti/tapas-fpl-app/commit/c59d77343efcb4eed2436d36a7632bea45a008fb))

# [0.11.0](https://github.com/quantti/tapas-fpl-app/compare/v0.10.0...v0.11.0) (2025-12-30)


### Features

* add live provisional bonus to GameRewards component ([bd80e18](https://github.com/quantti/tapas-fpl-app/commit/bd80e18e45e01c0ad3733b1ef3b8f78348f0b608))

# [0.10.0](https://github.com/quantti/tapas-fpl-app/compare/v0.9.1...v0.10.0) (2025-12-30)


### Features

* add roadmap page and fix layout consistency ([84454fb](https://github.com/quantti/tapas-fpl-app/commit/84454fb69a83d52ae8d6f1716a9ddeab05f79566))

## [0.9.1](https://github.com/quantti/tapas-fpl-app/compare/v0.9.0...v0.9.1) (2025-12-29)


### Bug Fixes

* add defensive check for missing fixture stats array ([610cb8b](https://github.com/quantti/tapas-fpl-app/commit/610cb8be32ae54d7a18a25d655d8a3878d9b480d))

# [0.9.0](https://github.com/quantti/tapas-fpl-app/compare/v0.8.0...v0.9.0) (2025-12-29)


### Features

* **dashboard:** add Game Rewards card with bonus and DefCon points ([ea29cee](https://github.com/quantti/tapas-fpl-app/commit/ea29cee9777e982711a30f32bd7b16e9ca8250b2))
* **live:** add local auto-substitution calculation ([fabaa46](https://github.com/quantti/tapas-fpl-app/commit/fabaa46d3db78bea0c2ccc9d1793f248cb95759f))

# [0.8.0](https://github.com/quantti/tapas-fpl-app/compare/v0.7.1...v0.8.0) (2025-12-27)


### Bug Fixes

* remove double hit deduction from live GW points ([a3f3e3b](https://github.com/quantti/tapas-fpl-app/commit/a3f3e3bb7c87c1dd79f8cd0bf48766d797d85b0e))
* rename format scripts for consistency ([0637ce2](https://github.com/quantti/tapas-fpl-app/commit/0637ce2997f8adc4f1a46709e61122bc96ebc8b2))


### Features

* **a11y:** add accessibility testing and fix color contrast issues ([dcc9d8f](https://github.com/quantti/tapas-fpl-app/commit/dcc9d8f5c6f767ecd086ea9bd2cdbd65d9b82968))

## [0.7.1](https://github.com/quantti/tapas-fpl-app/compare/v0.7.0...v0.7.1) (2025-12-26)


### Bug Fixes

* use explicit property declarations for FplApiError class ([bdf678e](https://github.com/quantti/tapas-fpl-app/commit/bdf678e0f69461a57a1db15d37415e180649cbaf))

# [0.7.0](https://github.com/quantti/tapas-fpl-app/compare/v0.6.4...v0.7.0) (2025-12-26)


### Features

* add graceful error handling for FPL API 503 responses ([70bc8c2](https://github.com/quantti/tapas-fpl-app/commit/70bc8c29c438cf36f102f4d40c1dc2b9f3080d26))

## [0.6.4](https://github.com/quantti/tapas-fpl-app/compare/v0.6.3...v0.6.4) (2025-12-26)


### Bug Fixes

* improve Free Transfers calculation accuracy ([0f20f32](https://github.com/quantti/tapas-fpl-app/commit/0f20f32514fca235e57d2a1a182afb45f5249cf9))
* reduce bootstrap-static cache TTL from 6h to 5min ([61665df](https://github.com/quantti/tapas-fpl-app/commit/61665df4175469a39e3b63b71505e2aa042bb061))

## [0.6.3](https://github.com/quantti/tapas-fpl-app/compare/v0.6.2...v0.6.3) (2025-12-26)


### Bug Fixes

* show remaining FT and hide arrows when GW hasn't started ([d9d9219](https://github.com/quantti/tapas-fpl-app/commit/d9d9219d5b786b6d7cf9b5dea2b094d553a55caa))

## [0.6.2](https://github.com/quantti/tapas-fpl-app/compare/v0.6.1...v0.6.2) (2025-12-26)


### Bug Fixes

* **ci:** add format:check script for CI pipeline ([66e9a6c](https://github.com/quantti/tapas-fpl-app/commit/66e9a6c0e1f61119675c4a2d2247880d7be8ee94))

## [0.6.1](https://github.com/quantti/tapas-fpl-app/compare/v0.6.0...v0.6.1) (2025-12-26)


### Bug Fixes

* **PitchPlayer:** rename -bench modifier to bench for CSS types compatibility ([2460587](https://github.com/quantti/tapas-fpl-app/commit/2460587576ffd1c92a11ecea5f224f97e312354d))

# [0.6.0](https://github.com/quantti/tapas-fpl-app/compare/v0.5.0...v0.6.0) (2025-12-26)


### Features

* add footer with copyright ([8743698](https://github.com/quantti/tapas-fpl-app/commit/8743698209c67e1371e2f5050354ad6b05dbe5d7))
* **statistics:** add Free Transfers Tracker card ([e530396](https://github.com/quantti/tapas-fpl-app/commit/e5303960e22d898ac7659331fdfb81411d889129))

# 0.5.0 (2025-12-26)


### Bug Fixes

* add gap between sidebar sections ([d01086c](https://github.com/quantti/tapas-fpl-app/commit/d01086c9934206ebe66a1be00ef111a38affd966))
* add SPA rewrites for client-side routing ([5cc4d95](https://github.com/quantti/tapas-fpl-app/commit/5cc4d95fa2e9305b66765406e0d994deec59a4a3))
* **api:** properly filter fixtures by gameweek ([c4b498d](https://github.com/quantti/tapas-fpl-app/commit/c4b498d311f9a3c9e6c2ba26b17ef178e9fd7a13))
* **backend:** add pytest to requirements.txt for CI ([20b961a](https://github.com/quantti/tapas-fpl-app/commit/20b961a2cf4165dbecf627fe6a089ebd1ffda92c))
* **backend:** add respx to requirements.txt for HTTP mocking ([cc66629](https://github.com/quantti/tapas-fpl-app/commit/cc666294d57f421f1f8fc5f3618f8c322faa47e5))
* **chart:** resolve readonly array and type errors in tooltip ([fe8174d](https://github.com/quantti/tapas-fpl-app/commit/fe8174d9662f8fa8ff00e9b84cb9578872447723))
* **ci:** correct flyctl-actions repo name (flyctl-actions not flyctl-action) ([b07d0a8](https://github.com/quantti/tapas-fpl-app/commit/b07d0a8efb006f044d65adfc5ca1875fadf7aac3))
* **ci:** use Playwright Docker image for consistent E2E environment ([0850f1b](https://github.com/quantti/tapas-fpl-app/commit/0850f1b4468524f1f15dcd36410e00925667dd59))
* correct points display in manager lineup ([e0b5658](https://github.com/quantti/tapas-fpl-app/commit/e0b565844bd9edb2f6b2f610308a24834a7bff5f))
* fetch fixtures even when not live for countdown display ([d8ac0b9](https://github.com/quantti/tapas-fpl-app/commit/d8ac0b960f3fdb34837556956a33af155768f33f))
* filter fixtures by gameweek to show correct points ([c28dc2e](https://github.com/quantti/tapas-fpl-app/commit/c28dc2e8187f0d7d1a3e25f488ec0d83e6d8c9e9))
* **gameweek:** align Team Value and Captains row heights ([c0c6cd2](https://github.com/quantti/tapas-fpl-app/commit/c0c6cd2ae70f0633d3633be7f96ed3adf29827bc))
* **gameweek:** prevent captain name from truncating ([f72f5c4](https://github.com/quantti/tapas-fpl-app/commit/f72f5c49939f25eb463cf99a01efd9bced8ac06e))
* improve mobile table layout with fixed column widths ([9569387](https://github.com/quantti/tapas-fpl-app/commit/95693879be2410a54db0421cad43119a88745285))
* **live:** use finished_provisional for more accurate live indicator ([0f3d153](https://github.com/quantti/tapas-fpl-app/commit/0f3d1537558b5f41c0f8293eb44ce7256e5ac9bb))
* make favicon PNG backgrounds transparent ([bc495c6](https://github.com/quantti/tapas-fpl-app/commit/bc495c62a8a9a92f093a855a057eda3cd1750c3c))
* **mobile:** prevent horizontal scroll causing floating content ([62a7deb](https://github.com/quantti/tapas-fpl-app/commit/62a7deb7ba25a28ee4d099d22fc8385e2f1605ca))
* **modal:** fix header spacing and add CI workflow ([ca98432](https://github.com/quantti/tapas-fpl-app/commit/ca9843249819b5b553e04b3507685a6cb83c485e))
* **modal:** wrap ManagerModal content with root CSS class ([61cd3c2](https://github.com/quantti/tapas-fpl-app/commit/61cd3c252b73cdf974e9440d157c83e596e08ec9))
* normalize chip names to lowercase for comparison ([9e9f594](https://github.com/quantti/tapas-fpl-app/commit/9e9f5944925b5eb66c619db4f99cbaa552f38d42))
* restore original favicon PNGs ([6b61832](https://github.com/quantti/tapas-fpl-app/commit/6b618321d78539367651f56a912139207f04a655))
* revert to Tabler Icons football SVG ([56710c7](https://github.com/quantti/tapas-fpl-app/commit/56710c74463877c1ad25670ade5fcaa76be3ca92))
* show chips based on current gameweek (first half vs full season) ([e7db1dc](https://github.com/quantti/tapas-fpl-app/commit/e7db1dcea91ab16a5e8894319f11cdf48ffffb92))
* **standings:** update total score and sort table during live games ([79060d9](https://github.com/quantti/tapas-fpl-app/commit/79060d9f611da181029f6f35e43361ea3e2b951f))
* **stats:** align rows between Team Value and Captains cards ([aa086a7](https://github.com/quantti/tapas-fpl-app/commit/aa086a7d5fb90d58e100f3db8661c100d08af367))
* **table:** improve mobile responsive layout for league standings ([5b8a66b](https://github.com/quantti/tapas-fpl-app/commit/5b8a66b5ccba51b3cf13675f96cb37a9e7f564b6))
* **tests:** create varied ownership percentages in mock data ([40dbb24](https://github.com/quantti/tapas-fpl-app/commit/40dbb24c79f26075826064bd94081c9d9feba196))
* **tests:** resolve act() warnings and add CI detection ([a0a4d59](https://github.com/quantti/tapas-fpl-app/commit/a0a4d59340a864563e09bc3f82b39c4bc339ff4a))
* **test:** use CI-generated visual snapshots for cross-environment consistency ([3736014](https://github.com/quantti/tapas-fpl-app/commit/3736014436e681a29716cf8f5015d08fbe565675))
* **test:** use Ubuntu 22.04 (jammy) Docker image to match CI environment ([cd86554](https://github.com/quantti/tapas-fpl-app/commit/cd865548a7918d73df30464893e894119da132ba))
* **test:** use wildcard patterns for API mocking ([c385818](https://github.com/quantti/tapas-fpl-app/commit/c38581866aa056a0fab35a180791835adcd671af))
* **ui:** forward HTML attributes in Card component ([0df6495](https://github.com/quantti/tapas-fpl-app/commit/0df649510dd9d2509a2280d9adf05445b771e8ba))
* **ui:** position chevron between name and stats in list rows ([dbf212f](https://github.com/quantti/tapas-fpl-app/commit/dbf212ff0ac17aba5ebb992e2f0eb6c2859826d0))
* update worker URL and remove debug logs ([fb199c9](https://github.com/quantti/tapas-fpl-app/commit/fb199c9a03b43842d1cdd651e7a2f22b8688b058))
* use classic soccer ball pattern for favicon ([a84554d](https://github.com/quantti/tapas-fpl-app/commit/a84554d0f46357c6c59f083a9a0ae10807c8810f))
* use Europe/Madrid timezone for date/time display ([fccfa5c](https://github.com/quantti/tapas-fpl-app/commit/fccfa5c561516ca125fbe23046218890e72e03ea))
* use favicon_io(2) favicon set ([0323c86](https://github.com/quantti/tapas-fpl-app/commit/0323c865745bcd9cbf69152a0b131712db5609de))
* use fixture.started instead of date comparison ([73a28a0](https://github.com/quantti/tapas-fpl-app/commit/73a28a0ede2dff2d397eb68cb7617c7dc47cefaa))
* wrap provisional bonus in parentheses for clarity ([cb90e12](https://github.com/quantti/tapas-fpl-app/commit/cb90e124dbdd89a95c4a4e5948c61cddfbc31593))


### Features

* adaptive favicons with prefers-color-scheme media queries ([8fb5e56](https://github.com/quantti/tapas-fpl-app/commit/8fb5e569ae0ebf8f00ebed4756aa9ce605a0d3a9))
* adaptive SVG favicon with classic soccer ball design ([e8aaef4](https://github.com/quantti/tapas-fpl-app/commit/e8aaef48cb0636124c5cf1d8afd6a7247ac3f87c))
* add bench points and captain differential tracking ([13388ff](https://github.com/quantti/tapas-fpl-app/commit/13388ff9454b11974eadd1fdad7e177c88d04e00))
* add chips remaining section ([7e54b69](https://github.com/quantti/tapas-fpl-app/commit/7e54b69111cf092b10c386819b613f9a93537c28))
* add countdown timer to next gameweek deadline ([1e6ebff](https://github.com/quantti/tapas-fpl-app/commit/1e6ebfff0cfd08131047b7edcef62aecf2e31e21))
* add dark theme with system preference detection ([0c1418a](https://github.com/quantti/tapas-fpl-app/commit/0c1418aa2cd996a1bd52f0003b95977fd10e25c9))
* add football favicon ([3bff129](https://github.com/quantti/tapas-fpl-app/commit/3bff1297233899cd8c5ff23294049041229c1ba9))
* add League Template Team card with pitch formation view ([19d7d8c](https://github.com/quantti/tapas-fpl-app/commit/19d7d8ca1066ee6135a0178712e6e0af4284da84))
* add light/dark mode favicons with media queries ([9a68a8e](https://github.com/quantti/tapas-fpl-app/commit/9a68a8e5d9a3a16f5890c70e88a384f94818c9bb))
* add manager lineup page with pitch formation view ([cb759aa](https://github.com/quantti/tapas-fpl-app/commit/cb759aad15f5e8229f524769ddae164d75052b3e))
* add player ownership view ([0f837d0](https://github.com/quantti/tapas-fpl-app/commit/0f837d05bcb2d2c7d74164a753c4ae2fa12422b7))
* add purple rounded background to favicon ([04fd43d](https://github.com/quantti/tapas-fpl-app/commit/04fd43d8344b26052454cb78bc841bce1b43e813))
* add scaling optimizations and layout improvements ([4a3e500](https://github.com/quantti/tapas-fpl-app/commit/4a3e500b937b814cc8e0496a8f02f4a8ec22f581))
* add semantic-release for automated versioning ([c74fe25](https://github.com/quantti/tapas-fpl-app/commit/c74fe25d9326bdf192df2883c7563ea8e539c00a))
* **analytics:** add recommended players feature ([8406dda](https://github.com/quantti/tapas-fpl-app/commit/8406dda6a49dfbf33c2cb400153f99372a2c6224))
* **analytics:** add Time to Sell section for underperforming players ([786809c](https://github.com/quantti/tapas-fpl-app/commit/786809c98729803dd32992309b5287e1d00331c8))
* **backend:** add Python/FastAPI backend with FPL API proxy ([0e59c03](https://github.com/quantti/tapas-fpl-app/commit/0e59c0363d43deefd9de3956cc738222e26f624e))
* **dashboard:** add league position history chart ([4ca4a3f](https://github.com/quantti/tapas-fpl-app/commit/4ca4a3fcec8daeff9a01fde4006038c8d31d3759))
* **modal:** add manager lineup modal with team shirts ([f32e0db](https://github.com/quantti/tapas-fpl-app/commit/f32e0db6674470cc25fbb8f2431c4e04cc660770))
* **PlayerOwnership:** add modal showing team owners on click ([df8d149](https://github.com/quantti/tapas-fpl-app/commit/df8d1494d6e17ff155967f0c8f580e51c451a260))
* **recommendations:** increase punts to 20 players for more variety ([ca12b7b](https://github.com/quantti/tapas-fpl-app/commit/ca12b7bc2f464ff3b9a7dbc22ac72b0bfd5f0baf))
* replace emojis with Lucide React icons ([077585f](https://github.com/quantti/tapas-fpl-app/commit/077585f76f661eb8f68d8cee0c7c2a67549d5184))
* replace favicon with proper soccer ball icon set ([ff3e8f5](https://github.com/quantti/tapas-fpl-app/commit/ff3e8f54392c9958b6742fd1496b12e5bfb6d42d))
* restore Cloudflare Workers for FPL API proxy ([dbe8b00](https://github.com/quantti/tapas-fpl-app/commit/dbe8b00336e69c9299aa1464287b538007dd851e))
* **test:** add Docker-based E2E testing for consistent snapshots ([1da8827](https://github.com/quantti/tapas-fpl-app/commit/1da88274a09c26a8919d99d5e907263720af3a47))
* **ui:** add barrel export and ARIA role support for Card ([8e160a7](https://github.com/quantti/tapas-fpl-app/commit/8e160a752ff3b8eb8c04bcb9c0609777d12ffc74))
* **ui:** add Card, CardHeader, RankedRow, ListRowButton primitives ([b54d800](https://github.com/quantti/tapas-fpl-app/commit/b54d8008c9aae73e5c046631ab812012c0b67317))
* **ui:** replace position dots with text badges (DEF/MID/FWD) ([266311f](https://github.com/quantti/tapas-fpl-app/commit/266311fc5e3db6f17ca330e5a07d107f19c0219c))
* use adaptive SVG favicon with embedded dark mode CSS ([7ab8b44](https://github.com/quantti/tapas-fpl-app/commit/7ab8b44ed9efe179943ecf685c4104a388219b57))
* use white outline football icon with transparent background ([ddf73c8](https://github.com/quantti/tapas-fpl-app/commit/ddf73c871fae2a388910704caefb4ee626906c0d))
