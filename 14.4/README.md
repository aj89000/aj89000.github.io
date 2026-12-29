# AJ-14.4

AJ-14.4 is an additive release under the original `aj89000/aj89000.github.io` repository.

## Interface
- A completely rebuilt Arabic RTL AJ Console Lab interface at `/14.4/`, replacing the previous presentation rather than recoloring or reusing it.
- A dedicated automatic firmware-status panel and a clear routing map for the office's configured firmware paths.
- The presentation layer remains separate from the execution engines; the 14.2, 14.04 and 14.05 runtime files were not changed by this interface redesign.
- Responsive layout for PS4 browser and desktop/mobile screens.

## Routing
- Firmware 14.04: opens the separate `1404/` runtime and GoldHEN v2.4b19.
- Firmware 14.05: opens the separate `1405/` runtime with GoldHEN v2.4b19.3; the AJ router sets its one-time auto-start flag before navigation.
- Firmware 11.50: forwards to the existing root Lapse host; its firmware-offset table is present in `ps4_offsets.js`.
- Firmware 11.52 is not enabled: although the root README lists it, `ps4_offsets.js` has no 11.52 entry or alias, so the Lapse engine rejects it. 11.00 is also deliberately not enabled because its support is described as theoretical.
- Firmware 12.00, 12.02, 12.50, 12.52, 13.00, 13.02, 13.04, 13.50, 13.52, 14.00 and 14.02: forwards to the existing `/14.2/` Afterglow host.
- Firmware 14.04: opens `1404/`; firmware 14.05: opens `1405/`.
- Other firmware, including 11.00, 11.52, 14.01 and 14.03: rejected rather than sent to an unverified chain.

## 14.04 runtime notes
- The 14.04 engine is adapted from `X-F1REBALL-X/ps4-jb` (AGPL-3.0). Upstream source and license notices are retained in this folder.
- Offline caching completes before the automatic three-second start sequence.
- On success, the page requests browser closure. PS4 shell/browser behavior must still be verified on a physical console.
- **PS4 Pro is not supported by the upstream 14.04 DMEM path.** Fat/Slim is the documented target.
- No claim of firmware 14.01 or 14.03 support is made. The 14.05 runtime is based on the upstream release identified below; its console-model coverage still requires physical testing.

## Credits
X-F1REBALL-X, SaudiDos, Mansour, SiSTR0 / GoldHEN contributors. See `1404/GOLDHEN-NOTICE.txt`.

The `14.2/` path remains unchanged.

## 14.05 runtime provenance
- `1405/` is adapted from [X-F1REBALL-X/ps4-jb](https://github.com/X-F1REBALL-X/ps4-jb), commit `e915ba6cf3de1d0d8a9713b8817471a61e7a8512` (2026-12-25), under AGPL-3.0.
- It uses GoldHEN v2.4b19.3 and includes its own AppCache manifest. Complete the first run online before relying on offline cached use.
- The upstream documentation explicitly warns that PS4 Pro on 14.04 is unsupported by its 14.04 DMEM path; that warning does not establish 14.05 model compatibility. The 14.05 model coverage is not independently verified here.
- The upstream README and AGPL-3.0 license are retained in `1405/UPSTREAM-README.md` and `1405/LICENSE`.
