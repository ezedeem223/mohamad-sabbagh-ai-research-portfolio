# Waste Classification with VGG16 Transfer Learning

<a id="waste-project-brief"></a>
<a id="waste-classification-using-transfer-learning"></a>
<a id="project-goal"></a>
<a id="verified-implementation"></a>
<a id="finalized-strengthening--waste-model-release-evidence-pack"></a>
<a id="safe-claims-with-required-caveats"></a>
<a id="what-must-not-be-claimed"></a>
<a id="future-extensions-not-current-claims"></a>
<a id="why-waste-is-third-in-review-order"></a>

[Repository](https://github.com/ezedeem223/waste-classification-transfer-learning) · [Implementation](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/predict.py) · [Evidence](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/CHECKPOINT_AND_INFERENCE_CARD.md)

**Source revision:** `322a36ef33558a32a9bfc3203efe402c15383d33`. **Role:** Transfer learning and direct model delivery.

## Research problem

Organic-versus-recyclable image classification using frozen-backbone and selectively fine-tuned VGG16. The recorded test comparison improved from 79% to 83% on the same 100-image subset; the trained checkpoint and direct predict.py inference entry point are included.

## System and methods

ImageNet VGG16(include_top=False) supports frozen-feature extraction and selective fine-tuning starting at block5_conv3. A custom dense/dropout binary head,150×150 RGB inputs and 1/255 rescaling are shared with the direct predictor. The stored workflow includes horizontal/shift augmentation, RMSprop, custom callbacks, exponential learning-rate scheduling, validation-loss checkpoint selection and configured early stopping. Configuring a stopping rule is not proof that it fired.

The recorded TensorFlow environment is 2.17.0. Generators list800 training,200 validation and 200 test images; the explicit evaluation loads a common100-image subset,50 Organic and 50 Recyclable. Ten epochs and steps_per_epoch=5 are historical configuration, not a claim that all nominal samples were visited. The frozen-backbone summary records19,172,673 parameters,4,457,985 trainable and 14,714,688 frozen. The two512-unit dense layers are an archived architecture detail, subject to the cited notebook/model-card record rather than a new model inspection.

predict.py resolves the bundled checkpoint, resizes/rescales input and returns a binary label and recyclable probability at a0.5 threshold; complementary organic probability is exposed. The release/inference cards, input contract, tests/import guard, calibration/thresholding protocol, interpretability protocol and failure matrix keep model delivery inspectable without implying industrial deployment.

## Selected contributions

- ImageNet VGG16 feature extraction and selective fine-tuning from block5_conv3 with a custom dense/dropout binary head.
- 150×150 RGB input and 1/255 rescaling; augmentation, RMSprop, custom callback/exponential learning-rate schedule, validation-loss checkpointing and configured early stopping.
- Recorded frozen-backbone versus fine-tuned comparison on a common 100-image test subset; per-class precision, recall and F1 remain in the evidence pack.
- Bundled 104,061,021-byte .keras checkpoint and direct predict.py interface returning Organic/Recyclable probabilities without retraining.
- Model release/checkpoint cards, inference reproducibility guide, calibration/thresholding and interpretability protocols, failure matrix, task card and sustainability boundary; historical tests are not new inference validation.

## Findings and evidence

- **79% → 83% — recorded test accuracy.** Historical stored outputs · same 100 test images (50 per class). [Evidence](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/METRIC_PROVENANCE_MATRIX.md).

Historical stored outputs show frozen-backbone accuracy 0.79 and fine-tuned0.83 on the same100test images(50 perclass):+4 percentage points. Fine-tuned best validation accuracy 0.8854/loss 0.2709; frozen validation accuracy 0.8802/loss 0.3567. Organic precision/recall 0.76/0.84→0.80/0.88; Recyclable0.82/0.74→0.87/0.78. Exact class F1 remains in the original report. No confusion matrix is invented. The numeric comparison is preserved stored evidence, not a current portfolio rerun or proof of broader generalization.

The full checkpoint is tracked at models/vgg16_waste_classifier.keras, Git blob39aea03dc48c7463657b2057589fedd3a511cb68,104,061,021 bytes; anonymous HTTP headers confirmed the same content length with zero model bytes downloaded. This practical checkpoint/predict route remains prominent regardless of display order.

- [Checkpoint And Inference Card](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/CHECKPOINT_AND_INFERENCE_CARD.md) — `docs/research_pack/CHECKPOINT_AND_INFERENCE_CARD.md`.
- [Predict](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/predict.py) — `predict.py`.
- [Vgg16 Waste Classifier](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/models/vgg16_waste_classifier.keras) — `models/vgg16_waste_classifier.keras`.
- [Academic Research Brief](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md) — `docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md`.
- [Model Card](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/MODEL_CARD.md) — `docs/research_pack/MODEL_CARD.md`.
- [Model Release Card](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/MODEL_RELEASE_CARD.md) — `docs/research_pack/MODEL_RELEASE_CARD.md`.
- [Checkpoint And Inference Card](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/CHECKPOINT_AND_INFERENCE_CARD.md) — `docs/research_pack/CHECKPOINT_AND_INFERENCE_CARD.md`.
- [Metric Provenance Matrix](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/METRIC_PROVENANCE_MATRIX.md) — `docs/research_pack/METRIC_PROVENANCE_MATRIX.md`.
- [Dataset And Task Card](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/DATASET_AND_TASK_CARD.md) — `docs/research_pack/DATASET_AND_TASK_CARD.md`.
- [Sustainability Use Case Boundary](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/SUSTAINABILITY_USE_CASE_BOUNDARY.md) — `docs/research_pack/SUSTAINABILITY_USE_CASE_BOUNDARY.md`.
- [Failure Mode Matrix](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/FAILURE_MODE_MATRIX.md) — `docs/research_pack/FAILURE_MODE_MATRIX.md`.
- [Calibration And Thresholding Protocol](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/CALIBRATION_AND_THRESHOLDING_PROTOCOL.md) — `docs/research_pack/CALIBRATION_AND_THRESHOLDING_PROTOCOL.md`.
- [Interpretability Protocol](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/INTERPRETABILITY_PROTOCOL.md) — `docs/research_pack/INTERPRETABILITY_PROTOCOL.md`.
- [Inference Reproducibility Guide](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/INFERENCE_REPRODUCIBILITY_GUIDE.md) — `docs/research_pack/INFERENCE_REPRODUCIBILITY_GUIDE.md`.
- [Reproducibility Checklist](https://github.com/ezedeem223/waste-classification-transfer-learning/blob/322a36ef33558a32a9bfc3203efe402c15383d33/docs/research_pack/REPRODUCIBILITY_CHECKLIST.md) — `docs/research_pack/REPRODUCIBILITY_CHECKLIST.md`.

## Reproducibility and access

Public checkpoint is a full tracked Git blob, not an LFS pointer; anonymous headers report 104,061,021 bytes. Prediction code is public; model not downloaded or loaded for this portfolio.

The checkpoint link is optional; the portfolio does not trigger a large download. Use the original prediction documentation/environment if choosing to run it separately. Dataset images are not bundled; historical synthetic CPU/test checks do not establish a new current inference benchmark. Scientific/model/data notices retain their terms.

## Limitations

Historical stored outputs · same 100 test images (50 per class). No industrial deployment or measured environmental-impact claim. Binary Organic/Recyclable only; background/lighting/domain shift and confidence calibration need broader evaluation. No measured environmental benefit, recycling-facility deployment or current benchmark rerun is claimed.

## Research directions

- Multi-class waste extension
- Domain adaptation to different waste imagery
- Model compression for edge deployment
- Fresh benchmark rerun with current dataset if available

These are future questions, not additional completed results. Original source attribution, dataset/model terms and scientific evidence remain at the linked repositories.
