# AJ-14.4

AJ-14.4 is an additive release under the original `aj89000/aj89000.github.io` repository.

## Routing
- Firmware 14.04: uses the separate `1404/` runtime and GoldHEN v2.4b19.
- Previously supported firmware: forwards to the untouched `/14.2/` release.
- Other firmware: rejected rather than sent to an unverified chain.

## 14.04 notes
- The 14.04 engine is adapted from `X-F1REBALL-X/ps4-jb` (AGPL-3.0). The upstream source and license are retained in this folder.
- First-run offline caching completes before the automatic 3-second countdown starts.
- On success, the page requests browser closure. Browser security/PS4 shell behavior must still be checked on a physical console; GoldHEN v2.4b19 also advertises its own Auto GoToHome feature.
- **PS4 Pro is not supported by the upstream 14.04 DMEM path at this time.** Fat/Slim support is the documented target.
- No claim of firmware 14.01, 14.03, or 14.05 support is made.

## Credits
X-F1REBALL-X, SaudiDos, Mansour, SiSTR0 / GoldHEN contributors. See `1404/GOLDHEN-NOTICE.txt`.

The `14.2/` path remains unchanged.
