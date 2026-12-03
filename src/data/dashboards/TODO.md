# Dashboard data: TODO

Every chart reads only from the JSON files in this folder. Nothing was invented or estimated.
These values were **not** in the result files provided. Add them and the matching charts can be extended.

## stable-explanations.json
- [ ] **Stability vs correctness (numbers).** Right now the page shows the paper's figure
      (`p2_fig5_checks_vs_correctness.png`) and the headline sentence. To make this chart
      interactive, add the per-setting values. For example:
      ```json
      "stability_vs_correctness": [
        { "setting": "R · Random · XGBoost", "check": "stability", "association": TODO, "p": TODO }
      ]
      ```
- [ ] **% correct explanations for LIME and TreeSHAP.** Only exact Shapley correctness
      (`correct_explanations_pct_exact_shapley`) is in the file. The "by method" chart currently uses
      `mean_attribution_share`.

## freezer-fault-detection.json
- [ ] GitHub / Zenodo links, when public. Add them to `projects[0].links` in `src/data/content.ts`.

## ann-mpc-cold-storage.json
- [x] Preprint DOI (10.20944/preprints202612.0363.v1), added Dec 2026.
- [ ] Public code repository, when available. Add it to the project's `links` in `src/data/content.ts`.

## Rules
- Aggregate results only. Never add survey microdata or firm-level rows (GESIS licence).
- Keep the `source` note accurate. It is shown under each dashboard.
