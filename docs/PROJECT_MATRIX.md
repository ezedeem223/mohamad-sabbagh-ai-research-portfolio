# Project matrix

<a id="cross-project-comparison--mohamad-sabbagh-portfolio"></a>
<a id="final-state--post-project-upgrade-sync"></a>
<a id="primary-comparison-table"></a>
<a id="portfolio-role-summary"></a>
<a id="research-alignment-hypotheses-not-verified-with-current-faculty-pages"></a>
<a id="what-this-matrix-tells-us-final-state"></a>

Tasks, contributions, recorded findings and access are compared directly. Display order is a reading route, not a grade of project quality.

## 1. Object-Aware Autoregressive Video World Models

**Task and role:** Generative video and temporal representation research. Action-conditioned video generation with discrete visual representations, frame-parallel causal dynamics and differentiable generated-history learning. A controlled Pong study separates reconstructing fine objects from predicting their motion.

**Distinct mechanisms:** Discrete visual tokens; Frame-parallel Transformer; Recurrent gradients; Two-rank FP32.

**Tangible evidence:** 60.24% — lower ball reconstruction MAE. R3 → R4 · exposed TRAIN · encoder/FSQ frozen.

**Access:** Public source, scalar evidence, reports and original figures; weights, raw data, ROM/state and game-derived media are not distributed.

**Scope:** Exposed TRAIN reconstruction qualification; mixed future-dynamics findings. C4 was not adopted; held-out generalization is not established.

[Code](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md) · [Evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/RESEARCH_REPORT_EN.pdf) · [Brief](../project_briefs/WORLD_MODELS_BRIEF.md)

## 2. Medical ECG Image-to-Signal Reconstruction Pipeline

**Task and role:** Biomedical reconstruction and numerical vision. Reconstructing calibrated 12-lead ECG waveforms from scanned or photographed sheets through YOLO lead detection, attention-enhanced EfficientNet-B3 U-Net segmentation, a ResNet50 fallback and Viterbi-based numerical tracing. A synthetic research workbench integrates waveform scoring, quality control, failure analysis and runtime compatibility checks.

**Distinct mechanisms:** YOLO · 12 leads; EfficientNet-B3 U-Net + scSE; ResNet50 fallback; Calibration · Viterbi.

**Tangible evidence:** 12-lead — calibrated waveform reconstruction. Image-to-signal pipeline + synthetic evaluation workbench.

**Access:** Public runtime and synthetic workbench; three Git LFS pointers declare checkpoints. Actual LFS downloads and loaded inference were not tested here; no patient data is distributed.

**Scope:** Synthetic evaluation; no clinical validation or diagnostic accuracy claim.

[Code](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/runtime/pipeline.py) · [Evidence](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md) · [Brief](../project_briefs/ECG_BRIEF.md)

## 3. Satellite Agricultural Land Classification with CNNs and CNN–ViT Models

**Task and role:** Comparative architectures and cross-framework vision. Comparative agricultural/non-agricultural satellite-image classification across four CNN and CNN–ViT model/framework routes in TensorFlow/Keras and PyTorch, with convolutional feature extraction, Transformer-based global context modeling and preserved evaluation artifacts.

**Distinct mechanisms:** CNN baselines; CNN–ViT hybrids; TensorFlow/Keras; PyTorch.

**Tangible evidence:** 4 routes — CNN and CNN–ViT across two frameworks. TensorFlow/Keras and PyTorch · binary agricultural land classification.

**Access:** Public source and historical scalar/visual artifacts; image data and default training checkpoints are not bundled. Some archived evaluations refer to external pretrained checkpoints.

**Scope:** Binary task and historical evaluation artifacts; no isolated causal attention gain or cross-dataset generalization.

[Code](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/src/satellite_land_classification/pytorch_vit.py) · [Evidence](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/results/model_comparison.csv) · [Brief](../project_briefs/SATELLITE_BRIEF.md)

## 4. Aircraft Damage Classification & Automated Report Generation with VGG16 and BLIP

**Task and role:** Multimodal systems and inspection-support integration. A multimodal inspection-support system combining VGG16 crack/dent classification with pretrained BLIP image captioning and structured reports, integrating TensorFlow and PyTorch behind a configurable Python interface.

**Distinct mechanisms:** Cross-framework integration; Vision-language generation; Structured reports; Human-review workflow.

**Tangible evidence:** VGG16 + BLIP — classifier-to-report interface. Cross-framework integration · pretrained captioner · human review.

**Access:** Public installable source, configs and archived outputs; classifier checkpoint absent. BLIP pretrained assets download on first use and were not downloaded here.

**Scope:** Inspection support with human review. BLIP is pretrained, not domain-fine-tuned; the classifier checkpoint is not bundled.

[Code](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/src/aircraft_damage/report_generator.py) · [Evidence](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/INSPECTION_REPORT_PROTOCOL.md) · [Brief](../project_briefs/AIRCRAFT_BRIEF.md)

## 5. Waste Classification with VGG16 Transfer Learning

**Task and role:** Transfer learning and direct model delivery. Organic-versus-recyclable image classification using frozen-backbone and selectively fine-tuned VGG16. The recorded test comparison improved from 79% to 83% on the same 100-image subset; the trained checkpoint and direct predict.py inference entry point are included.

**Distinct mechanisms:** ImageNet VGG16; Selective fine-tuning; Released checkpoint; Direct prediction.

**Tangible evidence:** 79% → 83% — recorded test accuracy. Historical stored outputs · same 100 test images (50 per class).

**Access:** Public checkpoint is a full tracked Git blob, not an LFS pointer; anonymous headers report 104,061,021 bytes. Prediction code is public; model not downloaded or loaded for this portfolio.

**Scope:** Historical stored outputs · same 100 test images (50 per class). No industrial deployment or measured environmental-impact claim.

[Code](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/predict.py) · [Evidence](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/CHECKPOINT_AND_INFERENCE_CARD.md) · [Brief](../project_briefs/WASTE_BRIEF.md)

## 6. Rainfall Prediction in Australia using Classical Machine Learning

**Task and role:** Statistical modeling, data engineering and evaluation methodology. Australian next-day rainfall classification (RainTomorrow) using Logistic Regression, Random Forest and XGBoost, with structured preprocessing, model selection, packaged training/inference interfaces and a documented temporal-split and leakage-risk audit.

**Distinct mechanisms:** Statistical ML; Feature pipelines; Hyperparameter search; Validation methodology.

**Tangible evidence:** 32 × 5 — configured search combinations × folds. Source configuration · not a newly executed search.

**Access:** Public package, configs and historical outputs; no raw weather dataset or default trained joblib checkpoint is bundled.

**Scope:** Historical metrics and documented protocols; temporal validation has not been demonstrated by the preserved runs.

[Code](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/src/rainfall_prediction/train.py) · [Evidence](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md) · [Brief](../project_briefs/RAINFALL_BRIEF.md)

## Research interests and next questions

Generative prediction connects to representations, conditioning and efficient numerical systems. Biomedical signal reconstruction connects to synthetic-to-real evaluation and calibrated extraction. Remote sensing connects to comparative architectures, multi-temporal imagery and domain shift. Aircraft connects to domain-grounded vision-language evaluation. Waste connects to model delivery, calibration and broader sustainable-vision datasets. Rainfall connects to temporal validation and environmental statistical learning. These are descriptive research directions, not external ratings, admission predictions or completed future experiments.

Waste retains the direct-inference/model-delivery route regardless of display position. ECG retains the numerical and biomedical depth of its full pipeline and workbench. See the [capability map](AI_RESEARCH_READINESS_SCORECARD.md) for shared engineering mechanisms and the [reading guide](PROFESSOR_READING_PATH.md) for discipline-specific routes.
