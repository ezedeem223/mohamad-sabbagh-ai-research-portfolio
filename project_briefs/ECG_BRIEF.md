# Medical ECG Image-to-Signal Reconstruction Pipeline

<a id="ecg-project-brief"></a>
<a id="project-goal"></a>
<a id="verified-pipeline-architecture"></a>
<a id="finalized-strengthening--ecg-research-workbench-seed"></a>
<a id="safe-claims"></a>
<a id="what-must-not-be-claimed"></a>
<a id="future-extensions-not-current-claims"></a>
<a id="research-application-support"></a>

[Repository](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline) · [Implementation](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/runtime/pipeline.py) · [Evidence](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md)

**Source revision:** `63763a50141d935704c677608eb9190f2372fdca`. **Role:** Biomedical reconstruction and numerical vision.

## Research problem

Reconstructing calibrated 12-lead ECG waveforms from scanned or photographed sheets through YOLO lead detection, attention-enhanced EfficientNet-B3 U-Net segmentation, a ResNet50 fallback and Viterbi-based numerical tracing. A synthetic research workbench integrates waveform scoring, quality control, failure analysis and runtime compatibility checks.

## System and methods

The runtime indexes input sheets deterministically and detects lead regions with YOLO. EfficientNet-B3 U-Net with scSE decoder attention is the primary segmenter; phase10 ResNet50 U-Net/scSE is an explicit config-selected alternative/fallback, not an obligatory second segmentation stage. Registry/config policy forbids automatic notebook-style checkpoint discovery. Structural anchorv57/notebook56, performance anchorv50/notebook49 and secondary performance referencev46/notebook45 preserve different roles.

Grid cues calibrate amplitude/time. Probability masks use thresholding, morphology and optional skeleton boosting. Viterbi dynamic programming uses negative-log probability and smoothness penalties; very wide/narrow masks follow the documented simpler extraction path. Filtering, resampling/timing normalization, lead consistency and strict length/value checks precede deterministic id,value CSV export. Typed configuration, Python API and CLI keep orchestration separate from opt-in overlays/debug comparisons.

The ECG Research Workbench Seed generates parametric synthetic12-lead ECG-like cases and paper-style images, with clean, blur, noise, low-contrast, rotation and cropped variants. Generation-only/scoring modes provide MAE, RMSE and an SNR-proxy. QC covers NaN/Inf, zeros/flatlines, amplitude, length, lead count and inter-lead variance. The eight-category conceptual atlas adds grid weakness, overlap and calibration ambiguity. Asset readiness, fixture adaptation and optional pipeline smoke tests report SKIPPED_ASSETS_MISSING explicitly.

The maintained grid estimator uses Sobel projections, peak spacing and admissible spacing aggregation. Signal postprocessing implements Savitzky–Golay smoothing, Butterworth high-pass filtering with filtfilt, scipy Fourier resampling and Einthoven residual correction. These are inspectable numerical mechanisms, not an isolated clinical-benefit measurement. The archived performance-anchor notebook also bounds a case-level OrderedDict LRU to twelve entries; this is historical case caching, distinct from current model-token caches.

[Grid estimator](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/calibration/grid.py) · [Signal postprocessing](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/postprocessing/signal.py) · [Archived performance anchor](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/archive/notebooks/ecg-sim2real-datagenerator-mohamad-sabbagh%20(49).ipynb).

## Selected contributions

- YOLO crop detection; EfficientNet-B3 U-Net with scSE as primary and an explicitly selected ResNet50 U-Net fallback, rather than a mandatory sequential segmentation cascade.
- Sobel-projection grid calibration, probability-mask morphology and smoothness-penalized Viterbi extraction; Savitzky–Golay filtering, Butterworth/filtfilt baseline removal, Fourier resampling and Einthoven lead-consistency correction.
- Strict 12-lead waveform validation and deterministic id,value CSV export through a typed/config-driven Python runtime, CLI and API.
- Dual anchors: structural v57/notebook56 and performance v50/notebook49; archived notebooks preserve the lineage without silently redefining the default runtime.
- Parametric synthetic ECG-like cases, MAE/RMSE/SNR-proxy scoring, QC for NaN/Inf, zeros/flatline, amplitude, length, lead count and inter-lead variance.
- Failure Mode Atlas with eight conceptual categories; asset-readiness inspector, synthetic fixture adapter and optional smoke test with SKIPPED_ASSETS_MISSING semantics.

## Findings and evidence

- **12-lead — calibrated waveform reconstruction.** Image-to-signal pipeline + synthetic evaluation workbench. [Evidence](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/README.md).

The tangible result is a maintained image-to-signal runtime plus synthetic evaluation/QC and compatibility workbench. Model policy, numerical extraction and export behavior are directly inspectable. The public archive contains57 historical notebooks; that is provenance breadth, not57 independent experiments. Specific historical training candidates (YOLOv8x15epochs, pseudo-label1500images/20 epochs, requested40000synthetic samples) are not promoted here without separately reconciled actual run records.

Three inspected Git LFS pointers declare136,715,059,53,454,686 and 135,647,702-byte model objects. Their existence is not evidence of downloaded weights or successful current patient-image inference. No paired clinical reconstruction accuracy, diagnostic result or external PhysioNet comparison is established. Synthetic scoring and fixture checks remain explicitly synthetic.

- [Synthetic Benchmark Protocol](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md) — `docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md`.
- [Pipeline](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/runtime/pipeline.py) — `src/ecg_digitizer/runtime/pipeline.py`.
- [Pipeline Compat](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/tree/63763a50141d935704c677608eb9190f2372fdca/tools/pipeline_compat) — `tools/pipeline_compat`.
- [Academic Research Brief](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md) — `docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md`.
- [Synthetic Benchmark Protocol](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md) — `docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md`.
- [Evaluation Protocol](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/EVALUATION_PROTOCOL.md) — `docs/research_pack/EVALUATION_PROTOCOL.md`.
- [Failure Mode Atlas](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/FAILURE_MODE_ATLAS.md) — `docs/research_pack/FAILURE_MODE_ATLAS.md`.
- [Reproducibility Checklist](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/REPRODUCIBILITY_CHECKLIST.md) — `docs/research_pack/REPRODUCIBILITY_CHECKLIST.md`.
- [Ecg Pipeline Compatibility Runbook](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/ECG_PIPELINE_COMPATIBILITY_RUNBOOK.md) — `docs/research_pack/ECG_PIPELINE_COMPATIBILITY_RUNBOOK.md`.
- [Pipeline Compatibility Protocol](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/PIPELINE_COMPATIBILITY_PROTOCOL.md) — `docs/research_pack/PIPELINE_COMPATIBILITY_PROTOCOL.md`.

## Reproducibility and access

Public runtime and synthetic workbench; three Git LFS pointers declare checkpoints. Actual LFS downloads and loaded inference were not tested here; no patient data is distributed.

Model policy/config, synthetic protocol, evaluation protocol, failure atlas, compatibility runbook and reproducibility checklist are linked below. Generation/scoring can be inspected without patient data. A skipped asset-dependent smoke test is not a pass; clinical data and required checkpoints need independent access and appropriate controls.

## Limitations

Synthetic evaluation; no clinical validation or diagnostic accuracy claim. Synthetic cases are ECG-like, not patient data. Competition score values were not preserved reliably enough for a numeric headline; late filtering heuristics and fallback quality remain open. The export contract is competition-style; diagnostic validity, medical-device deployment and paired clinical accuracy are not claimed.

## Research directions

- Real clinical ECG benchmark (requires paired image/signal data with data-use controls)
- Attention visualization over lead detection regions
- Extended failure mode atlas with real pipeline runs on edge cases
- Comparison against published ECG digitization methods (requires verified access)

These are future questions, not additional completed results. Original source attribution, dataset/model terms and scientific evidence remain at the linked repositories.
