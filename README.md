# Mohamad Sabbagh — AI Research & Engineering

<a id="mohamad-sabbagh--ai-research-portfolio"></a>
<a id="research-dossier--applied-aiml--computer-vision"></a>
<a id="what-this-repository-is"></a>
<a id="research-identity"></a>
<a id="the-five-projects"></a>
<a id="how-to-review-this-portfolio"></a>
<a id="evidence-and-honesty-policy"></a>
<a id="repository-map"></a>

**Computer Science undergraduate**  
World Models · Generative Video · Computer Vision · Machine Learning Systems

[![Portfolio Build & Integrity Checks](https://github.com/ezedeem223/mohamad-sabbagh-ai-research-portfolio/actions/workflows/portfolio-checks.yml/badge.svg)](https://github.com/ezedeem223/mohamad-sabbagh-ai-research-portfolio/actions/workflows/portfolio-checks.yml) [![MIT](https://img.shields.io/badge/license-MIT-116b64)](LICENSE) [![Release](https://img.shields.io/github/v/release/ezedeem223/mohamad-sabbagh-ai-research-portfolio?label=release)](https://github.com/ezedeem223/mohamad-sabbagh-ai-research-portfolio/releases) [![React + TypeScript](https://img.shields.io/badge/React-TypeScript-40576b)](replit.md)

I develop and evaluate machine learning systems for visual representation learning, action-conditioned video generation and multimodal perception. My work connects model training with algorithm design, numerical and distributed engineering, efficient inference, and experimental evaluation.

[Research statement](docs/RESEARCH_STATEMENT.md) · [Selected research overview](docs/ONE_PAGE_RESEARCH_DOSSIER.md) · [GitHub](https://github.com/ezedeem223) · [LinkedIn](https://www.linkedin.com/in/mohamed-sabbagh-b3a709309) · [Website](https://mohamad-sabbagh-ai-research-portfolio--za9699185.replit.app)

## Featured research

### [Object-Aware Autoregressive Video World Models](https://github.com/ezedeem223/object-aware-video-world-models)

How do fine-object representations affect recursive, action-conditioned video prediction? This independent Pong study combines discrete tokens, a frame-parallel causal Transformer, differentiable generated-history learning, exact source-dependency algorithms, distributed optimization and measured cached inference.

**60.24% lower ball reconstruction MAE** — R3 → R4, exposed TRAIN, encoder/FSQ frozen. **16,384 retained C3/C4 dynamics updates in one lineage, on two T4 GPUs.** The later dynamics intervention improved selected action-response measures but failed joint qualification and was not adopted. Reconstruction fidelity, action responsiveness and free-running prediction remain distinct.

[Report](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/RESEARCH_REPORT_EN.pdf) · [Implementation](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md) · [Results](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/results/README.md) · [Release](https://github.com/ezedeem223/object-aware-video-world-models/releases/tag/v0.1.0) · [Brief](project_briefs/WORLD_MODELS_BRIEF.md)

![Schematic: generated visual IDs feed the next prediction; decoded RGB is output only.](public/world-models-overview.svg)

## Selected research & engineering projects

### [Medical ECG Image-to-Signal Reconstruction Pipeline](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline)

12-lead ECG digitization using YOLO, attention-enhanced U-Net segmentation, physical calibration and Viterbi trace extraction, supported by a synthetic benchmarking and runtime-compatibility workbench. **Synthetic evaluation; no clinical validation.**

[Code](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/runtime/pipeline.py) · [Brief](project_briefs/ECG_BRIEF.md) · [Evidence](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md)

### [Satellite Agricultural Land Classification with CNNs and CNN–ViT Models](https://github.com/ezedeem223/satellite-land-classification-cnn-vit)

Four CNN and CNN–ViT routes combine convolutional features and Transformer context across **TensorFlow/Keras and PyTorch**, with preserved comparative outputs and checkpoint provenance. Binary agricultural land classification; historical comparison, not an isolated causal attention gain.

[Code](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/src/satellite_land_classification/pytorch_vit.py) · [Brief](project_briefs/SATELLITE_BRIEF.md) · [Evidence](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/results/model_comparison.csv)

### [Aircraft Damage Classification & Automated Report Generation with VGG16 and BLIP](https://github.com/ezedeem223/aircraft_damage_vgg16_blip)

VGG16 crack/dent classification and pretrained BLIP captioning feed structured reports through a **cross-framework, configurable Python interface**. Inspection-support protocol and report examples are available; human review is required.

[Code](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/src/aircraft_damage/report_generator.py) · [Brief](project_briefs/AIRCRAFT_BRIEF.md) · [Evidence](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/INSPECTION_REPORT_PROTOCOL.md)

### [Waste Classification with VGG16 Transfer Learning](https://github.com/ezedeem223/waste-classification-transfer-learning)

Frozen-backbone and selectively fine-tuned VGG16: **79% → 83% test accuracy**, historical stored outputs on the same100 images (50 per class). **Bundled trained checkpoint + predict.py** provide a direct model-delivery route.

[Code](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/predict.py) · [Brief](project_briefs/WASTE_BRIEF.md) · [Evidence](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/CHECKPOINT_AND_INFERENCE_CARD.md)

### [Rainfall Prediction in Australia using Classical Machine Learning](https://github.com/ezedeem223/rainfall-prediction-classifier)

Australian RainTomorrow classification with **LR/RF/XGBoost, feature pipelines, configured hyperparameter search and packaged inference**. Preserved feature importance, temporal-split/leakage audit and separate metric provenance document the evaluation methodology.

[Code](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/src/rainfall_prediction/train.py) · [Brief](project_briefs/RAINFALL_BRIEF.md) · [Evidence](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md)

## Research & technical capabilities

- **Generative Modeling & Representations:** discrete tokenization, conditioned generation and representation recovery.
- **Vision, Signals & Multimodal Systems:** detection/segmentation, numerical signal extraction, hybrid architectures and classifier-to-language integration.
- **Algorithms, Distributed Learning & Inference:** exact dependency predicates, Viterbi tracing, global DDP normalization, checkpoint continuation and bounded caches.
- **Experimental Evaluation & Research Software:** counterfactual and synthetic controls, temporal validation methodology, model packaging and traceable evidence.

[Eight evidence-backed capability areas](docs/AI_RESEARCH_READINESS_SCORECARD.md)

## Research directions

How can visual representations support temporal prediction, controllable generation and efficient learning systems? My interests connect world models, robust perception, synthetic-to-real reconstruction and evaluation under distribution shift. [Research statement](docs/RESEARCH_STATEMENT.md)

## Research documentation

[Overview](docs/ONE_PAGE_RESEARCH_DOSSIER.md) · [Evidence register](docs/EVIDENCE_TRACEABILITY_MATRIX.md) · [Project matrix](docs/PROJECT_MATRIX.md) · [Reading guide](docs/PROFESSOR_READING_PATH.md) · [Evidence & availability](docs/SOURCE_OF_TRUTH.md) · [All briefs](project_briefs/README.md)

## About this repository

This portfolio and its React/TypeScript website connect six research and engineering projects to their source, findings and evidence. Scientific repositories retain their original attributions and access boundaries. [Build & technical setup](replit.md) · [License](LICENSE) · [Attribution](NOTICE)

Build status and release badges report actual GitHub state when available; an unavailable badge is not a successful check or a scientific validation.
