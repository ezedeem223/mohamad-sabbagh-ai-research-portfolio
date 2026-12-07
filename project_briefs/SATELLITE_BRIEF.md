# Satellite Agricultural Land Classification with CNNs and CNN–ViT Models

<a id="satellite-project-brief"></a>
<a id="satellite-land-classification-with-cnn-and-cnn-vit-models"></a>
<a id="project-goal"></a>
<a id="verified-implementation"></a>
<a id="finalized-strengthening--satellite-research-evidence-pack"></a>
<a id="safe-claims"></a>
<a id="what-must-not-be-claimed"></a>
<a id="future-extensions-not-current-claims"></a>
<a id="research-application-support"></a>

[Repository](https://github.com/ezedeem223/satellite-land-classification-cnn-vit) · [Implementation](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/src/satellite_land_classification/pytorch_vit.py) · [Evidence](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/results/model_comparison.csv)

**Source revision:** `7c563a8a39429b02f298004df47f6d270a13d6cf`. **Role:** Comparative architectures and cross-framework vision.

## Research problem

Comparative agricultural/non-agricultural satellite-image classification across four CNN and CNN–ViT model/framework routes in TensorFlow/Keras and PyTorch, with convolutional feature extraction, Transformer-based global context modeling and preserved evaluation artifacts.

## System and methods

The binary task distinguishes class_0_non_agri from class_1_agri. Four maintained model/framework routes cover Keras CNN, PyTorch CNN, Keras CNN–ViT and PyTorch CNN–ViT. The hybrids use convolutional features before token/global-context processing; they are not pure standalone ViTs. The PyTorch source contains PatchEmbed, MHSA/QKV, TransformerBlock and CNNViTHybrid; Keras includes learned AddPositionEmbedding and a Transformer block.

The historical workflow examines memory-versus-generator loading, TensorFlow tf.data mapping/cache/prefetch, PyTorch Dataset/DataLoader, augmentation and model/checkpoint interfaces. Configs and CLI/package routes support training, evaluation and prediction. Preserved confusion matrices, ROC curves, reports and comparison tables are inspected with their model/framework/provenance rather than treated as an attention ablation. The evidence pack includes model-comparison and architecture explainers, task/dataset and limitation cards, explainability protocol, reproducibility checklist and validation/tests.

## Selected contributions

- Four maintained routes: Keras CNN, PyTorch CNN, Keras CNN–ViT and PyTorch CNN–ViT hybrid; binary class_0_non_agri versus class_1_agri.
- Convolutional feature maps bridged to tokens, QKV multi-head self-attention and Transformer blocks; learned positional embeddings in the Keras hybrid.
- Memory-versus-generator loading, tf.data mapping/cache/prefetch, Dataset/DataLoader, augmentation and explicit model/config/checkpoint interfaces.
- Preserved confusion matrices, ROC curves, classification reports and per-framework comparison rows with metric/checkpoint provenance.
- Architecture explainer, dataset/task card, explainability protocol, experiment limitation matrix, reproducibility checklist and source-level tests.

## Findings and evidence

- **4 routes — CNN and CNN–ViT across two frameworks.** TensorFlow/Keras and PyTorch · binary agricultural land classification. [Evidence](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/results/model_comparison.csv).

The stored comparison CSV maps Keras CNN0.9925, PyTorch CNN0.9988, Keras CNN–ViT0.9958 and PyTorch CNN–ViT0.9990. These are historical evaluation artifacts, not new reruns. The metric-provenance record explains that archived comparison evaluations may use external pretrained checkpoints and differ from short local training snapshots. Split/denominator comparability is not independently established here, so these accuracies are not landing-page headline claims or a causal Transformer advantage. Per-model precision/recall/F1/ROC records remain in the linked CSV/evidence pack. Confusion matrices, ROC curves and classifications are genuine stored artifacts, not newly generated visuals.

- [Model Comparison](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/results/model_comparison.csv) — `results/model_comparison.csv`.
- [Pytorch Vit](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/src/satellite_land_classification/pytorch_vit.py) — `src/satellite_land_classification/pytorch_vit.py`.
- [Metric Provenance Matrix](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/METRIC_PROVENANCE_MATRIX.md) — `docs/research_pack/METRIC_PROVENANCE_MATRIX.md`.
- [Academic Research Brief](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md) — `docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md`.
- [Model Comparison Brief](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/MODEL_COMPARISON_BRIEF.md) — `docs/research_pack/MODEL_COMPARISON_BRIEF.md`.
- [Metric Provenance Matrix](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/METRIC_PROVENANCE_MATRIX.md) — `docs/research_pack/METRIC_PROVENANCE_MATRIX.md`.
- [Experiment Limitation Matrix](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/EXPERIMENT_LIMITATION_MATRIX.md) — `docs/research_pack/EXPERIMENT_LIMITATION_MATRIX.md`.
- [Cnn Vs Cnn Vit Explainer](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/CNN_VS_CNN_VIT_EXPLAINER.md) — `docs/research_pack/CNN_VS_CNN_VIT_EXPLAINER.md`.
- [Dataset And Task Card](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/DATASET_AND_TASK_CARD.md) — `docs/research_pack/DATASET_AND_TASK_CARD.md`.
- [Explainability Protocol](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/EXPLAINABILITY_PROTOCOL.md) — `docs/research_pack/EXPLAINABILITY_PROTOCOL.md`.
- [Reproducibility Checklist](https://github.com/ezedeem223/satellite-land-classification-cnn-vit/blob/7c563a8a39429b02f298004df47f6d270a13d6cf/docs/research_pack/REPRODUCIBILITY_CHECKLIST.md) — `docs/research_pack/REPRODUCIBILITY_CHECKLIST.md`.

## Reproducibility and access

Public source and historical scalar/visual artifacts; image data and default training checkpoints are not bundled. Some archived evaluations refer to external pretrained checkpoints.

Source, configs, notebooks, task card, explainability and reproducibility documentation remain public. Dataset images and external checkpoints require their own terms/access. Original code/docs use scoped MIT; preserved teaching/notebook material retains embedded third-party attribution. Automatic NOASSERTION recognition does not negate the written license.

## Limitations

Binary task and historical evaluation artifacts; no isolated causal attention gain or cross-dataset generalization. No multi-temporal or cross-dataset study, state-of-the-art ranking, production geospatial service or independently reproduced benchmark is claimed. Attention visualization remains future-only unless genuine checkpoint outputs and rights are available.

## Research directions

- Attention visualization (only if existing checkpoint supports it without retraining)
- Multi-class land-use extension
- Multi-temporal analysis
- Cross-dataset validation study

These are future questions, not additional completed results. Original source attribution, dataset/model terms and scientific evidence remain at the linked repositories.
