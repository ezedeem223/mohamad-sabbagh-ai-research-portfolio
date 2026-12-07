# Research & engineering capabilities

<a id="ai-research-readiness-scorecard"></a>
<a id="qualitative-assessment--mohamad-sabbagh-portfolio"></a>
<a id="final-state--updated-after-evidence-pack-completion"></a>
<a id="ecg-image-to-signal-reconstruction-pipeline"></a>
<a id="satellite-land-classification-with-cnn-and-cnn-vit"></a>
<a id="waste-classification-using-transfer-learning"></a>
<a id="aircraft-damage-classification-and-report-generation"></a>
<a id="rainfall-prediction-in-australia"></a>
<a id="portfolio-level-assessment-final"></a>

Four connected groups cover eight underlying areas. Each area has a source route; these are demonstrated project mechanisms and evidence boundaries, not personal expertise scores or independent inventions.

## Generative Modeling & Representations

**Areas:** Generative AI / world models; Representation learning.

Discrete visual tokens, action-conditioned generation and frozen-interface representation recovery.

[World models](../project_briefs/WORLD_MODELS_BRIEF.md) · [Satellite classification](../project_briefs/SATELLITE_BRIEF.md) · [Source evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md)

## Vision, Signals & Multimodal Systems

**Areas:** Computer vision / signal reconstruction; Multimodal AI.

Detection-to-waveform numerical pipelines, comparative visual architectures and classifier-to-language integration.

[ECG reconstruction](../project_briefs/ECG_BRIEF.md) · [Satellite classification](../project_briefs/SATELLITE_BRIEF.md) · [Aircraft inspection support](../project_briefs/AIRCRAFT_BRIEF.md) · [Waste classification](../project_briefs/WASTE_BRIEF.md) · [Source evidence](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/runtime/pipeline.py)

## Algorithms, Distributed Learning & Inference

**Areas:** Algorithm / data engineering; Distributed / numerical engineering.

Exact source graphs, Viterbi tracing, feature pipelines, global DDP denominators, checkpoint replay and bounded caches.

[World models](../project_briefs/WORLD_MODELS_BRIEF.md) · [ECG reconstruction](../project_briefs/ECG_BRIEF.md) · [Rainfall prediction](../project_briefs/RAINFALL_BRIEF.md) · [Source evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md)

## Experimental Evaluation & Research Software

**Areas:** Inference / research software engineering; Experimental science / evaluation.

Packaged prediction, model delivery, synthetic controls, counterfactual tests, provenance, calibration and temporal-split risk.

[World models](../project_briefs/WORLD_MODELS_BRIEF.md) · [Waste classification](../project_briefs/WASTE_BRIEF.md) · [Rainfall prediction](../project_briefs/RAINFALL_BRIEF.md) · [Aircraft inspection support](../project_briefs/AIRCRAFT_BRIEF.md) · [Source evidence](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md)

## Mechanisms by project

### World models

- Exact finite source-dependency graphs: necessary-condition KD-tree filtering, full predicates, earliest witnesses, literal missingness and an independent integer-interval verifier.
- TRAIN-only mature-feature fitting, continuous/discrete controls, FSQ and staged object-aware representation recovery; encoder/FSQ-frozen decoder refinement.
- Block-causal four-layer dynamics with spatial/type/time encodings, action conditioning, reward/end heads and 64 visual IDs predicted in parallel within each autoregressive frame.
- Differentiable generated-history learning with functional recurrent KV graphs, hard-forward surrogate gradients and gradients through frozen-decoder inputs.
- Globally normalized two-rank FP32 optimization and exact model/Adam/sampler/per-rank RNG checkpoint continuation.
- Complete-block caching, generated-ID-only re-prime, scoped cold/warm inference and family→parent→arm counterfactual evaluation.
- Six technical pillars, all 21 mapped contribution units and 43 original claim IDs remain inspectable in the released implementation map.

[Implementation](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md) · [Evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/RESEARCH_REPORT_EN.pdf) · [Scope and access](../project_briefs/WORLD_MODELS_BRIEF.md)

### ECG reconstruction

- YOLO crop detection; EfficientNet-B3 U-Net with scSE as primary and an explicitly selected ResNet50 U-Net fallback, rather than a mandatory sequential segmentation cascade.
- Sobel-projection grid calibration, probability-mask morphology and smoothness-penalized Viterbi extraction; Savitzky–Golay filtering, Butterworth/filtfilt baseline removal, Fourier resampling and Einthoven lead-consistency correction.
- Strict 12-lead waveform validation and deterministic id,value CSV export through a typed/config-driven Python runtime, CLI and API.
- Dual anchors: structural v57/notebook56 and performance v50/notebook49; archived notebooks preserve the lineage without silently redefining the default runtime.
- Parametric synthetic ECG-like cases, MAE/RMSE/SNR-proxy scoring, QC for NaN/Inf, zeros/flatline, amplitude, length, lead count and inter-lead variance.
- Failure Mode Atlas with eight conceptual categories; asset-readiness inspector, synthetic fixture adapter and optional smoke test with SKIPPED_ASSETS_MISSING semantics.

[Implementation](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/runtime/pipeline.py) · [Evidence](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md) · [Scope and access](../project_briefs/ECG_BRIEF.md)

### Satellite classification

- Four maintained routes: Keras CNN, PyTorch CNN, Keras CNN–ViT and PyTorch CNN–ViT hybrid; binary class_0_non_agri versus class_1_agri.
- Convolutional feature maps bridged to tokens, QKV multi-head self-attention and Transformer blocks; learned positional embeddings in the Keras hybrid.
- Memory-versus-generator loading, tf.data mapping/cache/prefetch, Dataset/DataLoader, augmentation and explicit model/config/checkpoint interfaces.
- Preserved confusion matrices, ROC curves, classification reports and per-framework comparison rows with metric/checkpoint provenance.
- Architecture explainer, dataset/task card, explainability protocol, experiment limitation matrix, reproducibility checklist and source-level tests.

[Implementation](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/src/satellite_land_classification/pytorch_vit.py) · [Evidence](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/results/model_comparison.csv) · [Scope and access](../project_briefs/SATELLITE_BRIEF.md)

### Aircraft inspection support

- VGG16 transfer-learning classifier for crack/dent labels coupled to pretrained BLIP caption and summary generation with structured human-review reports.
- The archived BlipCaptionSummaryLayer bridges Keras to PyTorch through tf.py_function and tf.string; this historical bridge is distinguished from the maintained Python report-generator API.
- Maintained lazy BLIP loading, automatic CPU/CUDA selection, explicit asset/error status and template fallbacks; config-driven CLI/API and Gradio with bounded config/classifier/report-generator instance caches.
- Training/evaluation artifacts remain separate from pretrained-model integration; notebook cell 48 records one 32-image evaluation step from a 50-image directory.
- Inspection Report Protocol, model/task cards, vision-language limitations, failure matrix and reproducibility checklist; first-use BLIP assets require an external download.

[Implementation](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/src/aircraft_damage/report_generator.py) · [Evidence](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/INSPECTION_REPORT_PROTOCOL.md) · [Scope and access](../project_briefs/AIRCRAFT_BRIEF.md)

### Waste classification

- ImageNet VGG16 feature extraction and selective fine-tuning from block5_conv3 with a custom dense/dropout binary head.
- 150×150 RGB input and 1/255 rescaling; augmentation, RMSprop, custom callback/exponential learning-rate schedule, validation-loss checkpointing and configured early stopping.
- Recorded frozen-backbone versus fine-tuned comparison on a common 100-image test subset; per-class precision, recall and F1 remain in the evidence pack.
- Bundled 104,061,021-byte .keras checkpoint and direct predict.py interface returning Organic/Recyclable probabilities without retraining.
- Model release/checkpoint cards, inference reproducibility guide, calibration/thresholding and interpretability protocols, failure matrix, task card and sustainability boundary; historical tests are not new inference validation.

[Implementation](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/predict.py) · [Evidence](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/CHECKPOINT_AND_INFERENCE_CARD.md) · [Scope and access](../project_briefs/WASTE_BRIEF.md)

### Rainfall prediction

- Australian RainTomorrow task with a separately documented Melbourne-area same-day archived notebook variant.
- Date-to-season features, missing-value handling, numerical StandardScaler and categorical OneHotEncoder in a ColumnTransformer/Pipeline, with unknown-category behavior explicit.
- Logistic Regression, Random Forest and XGBoost interfaces; 32 configured grid combinations with five folds, not a newly executed 160-fit claim.
- Joblib model bundle preserves the fitted pipeline, target encoder and input feature contract; CSV/JSON prediction supports class probabilities.
- Separate original README metrics and confusion-matrix-derived metrics; RF overfitting, missing archived XGBoost training cells and temporal leakage risks retained.
- Feature-importance artifact, interpretability and calibration/thresholding protocols, Error Analysis Playbook, temporal-validation protocol and leakage/split risk audit.

[Implementation](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/src/rainfall_prediction/train.py) · [Evidence](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md) · [Scope and access](../project_briefs/RAINFALL_BRIEF.md)

## Scope of the flagship contribution map

All six original World Models technical pillars and 21 mapped units remain directly reachable in the [canonical implementation](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md) and [contribution/provenance record](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/CONTRIBUTIONS_AND_PROVENANCE.md). They are source/evidence units, not21 experiments or novel inventions. Classical statistics, preprocessing, framework interoperability, model delivery, calibration, failure analysis and research documentation remain visible through the five other projects.

## Observable evidence dimensions

Problem clarity is established by explicit tasks/targets; technical depth by named mechanisms and source; reproducibility by actual access and environment boundaries; evaluation by stored metrics and protocols; documentation by cards, provenance and failure records; future potential by concrete open questions; risk awareness by clinical, inspection, dataset/split and deployment limitations. No High/Very High ratings, admission probabilities or competency certification are assigned.

## Complete World Models contribution index

Original CAP identifiers and scientific/runtime scope remain unchanged. Historical markers are not relabeled complete public runtimes.

- **CAP-01 — Exact dependency graph.** [pollux/quality_recovery/r1_main40_saved_exact_recovery_index.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/r1_main40_saved_exact_recovery_index.py); finite saved source execution.
- **CAP-02 — Independent interval verification.** [pollux/quality_recovery/r1_main40_saved_exact_recovery_cold_index.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/r1_main40_saved_exact_recovery_cold_index.py); independent finite saved verification.
- **CAP-03 — Temporal and restore alignment.** [pollux/quality_recovery/r1_main_runtime.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/r1_main_runtime.py); historical execution reported.
- **CAP-04 — Collapse and continuous controls.** [docs/SCIENTIFIC_HISTORY.md](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/SCIENTIFIC_HISTORY.md); Historical execution; public interface marker only, full original implementation restricted.
- **CAP-05 — TRAIN-only mature feature fitting.** [docs/SCIENTIFIC_HISTORY.md](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/SCIENTIFIC_HISTORY.md); Historical execution; public interface marker only, full original implementation restricted.
- **CAP-06 — Measurement correction.** [docs/SCIENTIFIC_HISTORY.md](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/SCIENTIFIC_HISTORY.md); Historical archived implementation/results; not a full public runtime.
- **CAP-07 — Object-aware frozen-latent repair.** [pollux/quality_recovery/r02/model.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/r02/model.py); retained training and verified reconstruction.
- **CAP-08 — Frame-parallel block-causal generation.** [pollux/quality_recovery/d2c2/dynamics.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/d2c2/dynamics.py); executed model and source.
- **CAP-09 — Generated-only context.** [pollux/quality_recovery/d2c2/generation.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/d2c2/generation.py); executed inference.
- **CAP-10 — Functional differentiable KV cache.** [pollux/quality_recovery/c4/differentiable.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c4/differentiable.py); executed disposable checks and retained training.
- **CAP-11 — Hard-forward surrogate and inverse FSQ.** [pollux/quality_recovery/c4/differentiable.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c4/differentiable.py); executed numerical engineering.
- **CAP-12 — Frozen-decoder input gradients.** [pollux/quality_recovery/c4/differentiable.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c4/differentiable.py); executed numerical engineering.
- **CAP-13 — Distributed global denominators.** [pollux/quality_recovery/c4/objectives.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c4/objectives.py); executed distributed training.
- **CAP-14 — Collective safety and continuation.** [pollux/quality_recovery/c4/checkpoint.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c4/checkpoint.py); executed and verified.
- **CAP-15 — Historical CPU request benchmark.** [docs/SCIENTIFIC_HISTORY.md](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/SCIENTIFIC_HISTORY.md); Historical archived implementation/results; not a full public runtime.
- **CAP-16 — Separate GPU request measurement.** [pollux/quality_recovery/c3/evaluation.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c3/evaluation.py); native gpu inference measurement.
- **CAP-17 — Disposable topology comparison.** [pollux/quality_recovery/d2c2/dual_native.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/d2c2/dual_native.py); disposable engineering profile.
- **CAP-18 — Matched action and null controls.** [pollux/quality_recovery/c4/evaluation.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c4/evaluation.py); retained model evaluation.
- **CAP-19 — Teacher and horizon diagnostics.** [pollux/quality_recovery/c4/verification.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c4/verification.py); saved output evidence and derived arithmetic.
- **CAP-20 — Independent saved verification.** [pollux/quality_recovery/c4/verification.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/pollux/quality_recovery/c4/verification.py); independent saved arithmetic.
- **CAP-21 — Environment and technical runtime recovery.** [tools/c0_technical_h1.py](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/tools/c0_technical_h1.py); reused actual technical validation.
