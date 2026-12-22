# LayerAnvil companion • 08M

This is a separate AGPL-3.0 fork of [maziggy/bambuddy](https://github.com/maziggy/bambuddy), based on e066161. The companion runs locally alongside [LayerAnvil Discover](https://github.com/yes2danny/LayerAnvil/tree/codex/makerworld-bridge). The upstream license and notices are included.

## Run on the studio PC

Use Docker Desktop with Linux containers. From this repository on branch `codex/layeranvil-handoff`, run

```sh
docker compose -f compose.layeranvil.yml up --build -d --wait
```

The custom Compose file binds only 127.0.0.1 port 18483. No host network, printer discovery ports, Docker socket, home directory or existing Bambuddy volumes are shared. Its two named volumes hold private data and logs. It has no automatic restart policy. Use this Compose file for the preview, as the upstream default has different networking and access.

1. Open Discover on the studio PC. Click Refresh if the companion was offline. On your first visit choose Open Bambuddy and set up local authentication, then return to Discover. If you open a review before setup or sign-in, Bambuddy keeps the numeric selection and returns you to the protected review page.
2. In your browser, select a MakerWorld profile and paste the full link in Discover. Use Check link, then Review in Bambuddy. You can also use a model link without a selection.
3. Confirm the numeric selection. Resolve retrieves the public listing. A selected ID must match exactly one row by instance ID or profile ID. Duplicate or missing IDs block import. If the selection changes or a refresh fails, resolve again before saving. Review hides bulk import and the recent imports sidebar.
4. Downloading into Bambuddy uses its Bambu Cloud sign-in. Keep credentials out of the repositories. You can instead inspect a downloaded project in Discover with no Bambuddy login. Before a download, the companion checks that the selected model, instance and profile still match. If the listing has changed, resolve it again. Check the actual printer, nozzle, plate, supports and AMS assignments in your slicer every time.

Opening a link cannot print. No printer registration, pairing, network mode change or job is needed to test the handoff. The companion is a full separate app and its own controls remain available if you configure it. Keep it private to the PC.

## What the review checks

Save and Save & Slice in LayerAnvil review send the selected pair with `verify_instance: true` to the local import endpoint. The server checks the fresh design metadata it already requests. When the design omits the plate, it checks the usual instances list. Missing, changed or ambiguous mappings return HTTP 409 before requesting a download link or writing to the library. Review never substitutes a profile-only download if the verified instance has no file link. Ordinary Bambuddy imports retain their existing defaults.

This verifies IDs. A creator may update the file under the same IDs, and Bambuddy may reuse an existing library file for the same model and profile. If a returned profile differs, review stops before opening the slicer. Always inspect the project before printing.

## Stop and resume

```sh
docker compose -f compose.layeranvil.yml stop
docker compose -f compose.layeranvil.yml start
```

Use the first command to stop. The second resumes the same installation, retaining its volumes. For local changes, repeat the build command. Review uses the fixed route `/model-sources?tab=makerworld#layeranvil=MODEL.PROFILE` with positive decimal IDs and an optional profile. The fragment stays in the browser. The health response advertises `X-LayerAnvil-Handoff: 1`.

## Checks

In `frontend/src/__tests__/pages`, the MakerworldPage, SetupPageWiring and LoginPage tests cover explicit resolve, both ID formats, invalid or changed selections, setup and sign-in redirects. LayerAnvil's `python -m tools.discover_smoke --bridge` verifies the browser handoff in a disposable, unpaired test environment with setup complete and no login required. Keep the personal installation separate. It blocks external browser traffic and never requests a download or print.

With the backend test dependencies installed, run the mocked provider and route tests from the repository root.

```sh
python -m pytest -q backend/tests/unit/services/test_makerworld.py backend/tests/unit/test_makerworld_routes.py backend/tests/unit/services/test_model_provider_interface.py
```
