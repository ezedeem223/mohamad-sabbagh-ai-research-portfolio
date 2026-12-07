# Research reading guide

<a id="professor-reading-path"></a>
<a id="guide-for-academic-reviewers--mohamad-sabbagh-portfolio"></a>
<a id="final-state--five-finalized-repositories-with-evidence-packs"></a>
<a id="60-second-path--is-this-candidate-worth-a-closer-look"></a>
<a id="3-minute-path--what-is-the-strongest-work"></a>
<a id="10-minute-path--is-this-candidate-research-ready"></a>
<a id="reproducibility-path--can-i-trust-these-results"></a>
<a id="medical-ai-path"></a>
<a id="remote-sensing-path"></a>
<a id="vision-language-path"></a>
<a id="breadth-path--does-the-candidate-work-outside-comfort-zone"></a>
<a id="what-to-expect--honest-framing-for-reviewers"></a>

These are suggested reading depths, not measured usability times. Each route leads directly to source or evidence; no prior discussion is needed.

## Overview — approximately60 seconds

[Selected Research Overview](ONE_PAGE_RESEARCH_DOSSIER.md), then the [World Models report](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/RESEARCH_REPORT_EN.pdf) and the [ECG pipeline](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/runtime/pipeline.py). Start with the reconstruction result, temporal-prediction boundary and the concrete systems behind them.

## Methods — approximately3 minutes

[World Models](../project_briefs/WORLD_MODELS_BRIEF.md), [ECG](../project_briefs/ECG_BRIEF.md), [satellite](../project_briefs/SATELLITE_BRIEF.md) and [Waste's model-delivery route](../project_briefs/WASTE_BRIEF.md). The [project matrix](PROJECT_MATRIX.md) compares observable tasks, mechanisms, access and limitations without ranking personal expertise.

## Research direction — approximately10 minutes

[Research statement](RESEARCH_STATEMENT.md), [eight-area capability map](AI_RESEARCH_READINESS_SCORECARD.md), [project briefs](../project_briefs/README.md), [evidence register](EVIDENCE_TRACEABILITY_MATRIX.md) and [availability](SOURCE_OF_TRUTH.md). Separate implemented mechanisms, recorded scientific runs, stored evaluation, synthetic fixtures and future protocols.

## Deep technical and reproducibility

### Generative modeling, algorithms and numerical systems

[Implementation](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md) · [Architecture](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/ARCHITECTURE.md) · [Reproducibility](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/REPRODUCIBILITY.md) · [Claims Evidence Matrix](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/CLAIMS_EVIDENCE_MATRIX.md)

### Medical signals and synthetic evaluation

[Models](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/configs/models.yaml) · [Trace](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/src/ecg_digitizer/extraction/trace.py) · [Synthetic Benchmark Protocol](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/SYNTHETIC_BENCHMARK_PROTOCOL.md) · [Failure Mode Atlas](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/FAILURE_MODE_ATLAS.md) · [Ecg Pipeline Compatibility Runbook](https://github.com/ezedeem223/medical-ecg-image-to-signal-reconstruction-pipeline/blob/63763a50141d935704c677608eb9190f2372fdca/docs/research_pack/ECG_PIPELINE_COMPATIBILITY_RUNBOOK.md)

### Remote sensing and comparative architectures

[Pytorch Vit](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/src/satellite_land_classification/pytorch_vit.py) · [Model Comparison](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/results/model_comparison.csv) · [Experiment Limitation Matrix](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/EXPERIMENT_LIMITATION_MATRIX.md) · [Explainability Protocol](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/EXPLAINABILITY_PROTOCOL.md)

### Vision-language integration

[Report Generator](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/src/aircraft_damage/report_generator.py) · [Aircraft Damage Vgg16 Blip](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/notebooks/aircraft_damage_vgg16_blip.ipynb) · [Inspection Report Protocol](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/INSPECTION_REPORT_PROTOCOL.md) · [Vision Language Limitations](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/VISION_LANGUAGE_LIMITATIONS.md)

### Model delivery and sustainable vision

[Vgg16 Waste Classifier](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/models/vgg16_waste_classifier.keras) · [Predict](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/predict.py) · [Inference Reproducibility Guide](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/INFERENCE_REPRODUCIBILITY_GUIDE.md) · [Calibration And Thresholding Protocol](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/CALIBRATION_AND_THRESHOLDING_PROTOCOL.md) · [Interpretability Protocol](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/INTERPRETABILITY_PROTOCOL.md)

### Statistical evaluation and environmental data

[Train](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/src/rainfall_prediction/train.py) · [Metrics](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/results/metrics.json) · [Feature Importance](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/results/feature_importance.png) · [Temporal Validation Protocol](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/TEMPORAL_VALIDATION_PROTOCOL.md) · [Leakage And Split Risk Audit](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md) · [Error Analysis Playbook](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/ERROR_ANALYSIS_PLAYBOOK.md)

## Breadth and interpretation

For practical model access, begin with Waste's released checkpoint and prediction documentation. For multimodal behavior, inspect Aircraft's report protocol and first-use asset/fallback handling. For classical ML, follow Rainfall's feature-importance, calibration, interpretability and split-risk records. For biomedical quality, follow ECG's scoring/QC and synthetic-runtime compatibility. These routes remain useful alongside the generative flagship.

No project is presented as a peer-reviewed publication, certified inspection tool, clinical device or operational forecasting service. Source inspection and saved-evidence verification are not independent training replication. Model/data access and original licenses differ by project; consult [Project evidence & availability](SOURCE_OF_TRUTH.md) before attempting reproduction.
