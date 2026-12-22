# LayerAnvil companion • 08L

This is a separate AGPL-3.0 fork of [maziggy/bambuddy](https://github.com/maziggy/bambuddy), based on e066161. The companion runs locally alongside [LayerAnvil Discover](https://github.com/yes2danny/LayerAnvil/tree/codex/makerworld-bridge). The upstream license and notices are included.

## Run on the studio PC

Use Docker Desktop with Linux containers. From this repository on branch `codex/layeranvil-handoff`, run

```sh
docker compose -f compose.layeranvil.yml up --build -d --wait
```

The custom Compose file binds only 127.0.0.1 port 18483. No host network, printer discovery ports, Docker socket, home directory or existing Bambuddy volumes are shared. Its two named volumes hold private data and logs. It has no automatic restart policy. Use this Compose file for the preview, as the upstream default has different networking and access.

1. Open Discover on the studio PC. Click Refresh if the companion was offline. On your first visit choose Open Bambuddy and set up local authentication, then return to Discover. Sign in before starting the review, as the setup or login page may drop the selection.
2. In your browser, select a MakerWorld profile and paste the full link in Discover. Use Check link, then Review in Bambuddy. You can also use a model link without a selection.
3. Confirm the numeric selection. Resolve retrieves the public listing. A selection must match exactly one instance or profile identifier on that model. If it fails, revisit the original listing. No fallback to the first result or bulk import in review mode.
4. Downloading into Bambuddy uses its Bambu Cloud sign-in. Keep credentials out of the repositories. You can instead inspect a downloaded project in Discover with no Bambuddy login. Never assume slicer presets match installed hardware.

Opening a link cannot print. No printer registration, pairing, network mode change or job is needed to test the handoff. The companion is a full separate app and its own controls remain available if you configure it. Keep it private to the PC.

## Stop and resume

```sh
docker compose -f compose.layeranvil.yml stop
docker compose -f compose.layeranvil.yml start
```

Use the first command to stop. The second resumes the same installation, retaining its volumes. For local changes, repeat the build command. Review uses the fixed route `/model-sources?tab=makerworld#layeranvil=MODEL.PROFILE` with positive decimal IDs and an optional profile. The fragment stays in the browser. The health response advertises `X-LayerAnvil-Handoff: 1`.

## Checks

The tests in `frontend/src/__tests__/pages/MakerworldPage.test.tsx` exercise explicit resolve, both ID formats and mismatch blocking. LayerAnvil's `python -m tools.discover_smoke --bridge` verifies the browser handoff in a disposable, unpaired test environment with setup complete and no login required. Keep the personal installation separate. It blocks external browser traffic and never requests a download or print.
