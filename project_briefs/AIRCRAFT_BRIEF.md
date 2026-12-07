# Aircraft Damage Classification & Automated Report Generation with VGG16 and BLIP

<a id="aircraft-project-brief"></a>
<a id="aircraft-damage-classification-and-report-generation-using-vgg16-and-blip"></a>
<a id="project-goal"></a>
<a id="verified-implementation"></a>
<a id="finalized-strengthening--aircraft-research-evidence-pack"></a>
<a id="safe-claims"></a>
<a id="what-must-not-be-claimed"></a>
<a id="future-extensions-not-current-claims"></a>
<a id="research-application-support"></a>

[Repository](https://github.com/ezedeem223/aircraft_damage_vgg16_blip) · [Implementation](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/src/aircraft_damage/report_generator.py) · [Evidence](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/INSPECTION_REPORT_PROTOCOL.md)

**Source revision:** `6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5`. **Role:** Multimodal systems and inspection-support integration.

## Research problem

A multimodal inspection-support system combining VGG16 crack/dent classification with pretrained BLIP image captioning and structured reports, integrating TensorFlow and PyTorch behind a configurable Python interface.

## System and methods

A VGG16 binary classifier transfers ImageNet features to crack/dent labels. Pretrained Salesforce/blip-image-captioning-base produces captions/summaries; neither the checkpoint nor the text generator is presented as a newly invented architecture. In the archived notebook, BlipCaptionSummaryLayer is a custom Keras layer whose call() uses tf.py_function and returns tf.string around PyTorch BLIP generation. This is a historical cross-framework bridge, not the current runtime API or evidence of differentiable end-to-end classifier/captioner training.

The maintained src-layout aircraft_damage package provides config-driven scripts and a structured ReportBundle/BLIPReportGenerator API with lazy loading, automatic CPU/CUDA choice, first-use asset handling, metadata and fallback report text/status. A Gradio interface exposes the workflow. The original notebook and sample report artifacts retain provenance. Report protocol, model/task cards, vision-language limitations and failure matrix govern human interpretation.

The maintained Gradio interface uses functools.lru_cache: maxsize=2 for configuration loading and maxsize=1 each for classifier and report-generator instances. This bounds repeated instance/config loading. It is not a token KV-cache, a measured speedup or evidence of custom BLIP training.

[Gradio cache implementation](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/app/gradio_app.py).

## Selected contributions

- VGG16 transfer-learning classifier for crack/dent labels coupled to pretrained BLIP caption and summary generation with structured human-review reports.
- The archived BlipCaptionSummaryLayer bridges Keras to PyTorch through tf.py_function and tf.string; this historical bridge is distinguished from the maintained Python report-generator API.
- Maintained lazy BLIP loading, automatic CPU/CUDA selection, explicit asset/error status and template fallbacks; config-driven CLI/API and Gradio with bounded config/classifier/report-generator instance caches.
- Training/evaluation artifacts remain separate from pretrained-model integration; notebook cell 48 records one 32-image evaluation step from a 50-image directory.
- Inspection Report Protocol, model/task cards, vision-language limitations, failure matrix and reproducibility checklist; first-use BLIP assets require an external download.

## Findings and evidence

- **VGG16 + BLIP — classifier-to-report interface.** Cross-framework integration · pretrained captioner · human review. [Evidence](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/src/aircraft_damage/report_generator.py).

The exact archived notebook blob17394836e7204a33b7335b46706ecec2f7ef4a61 was inspected. Zero-based cell 17 sets batch_size=32 and n_epochs=5; cell 29 lists50 test images; cell 48 evaluates with steps=samples//batch_size and stores1/1, accuracy 0.6875 and loss 0.7326. Thus **68.75% on the recorded32-image test batch (archived notebook)** is the supported statement, not accuracy over all 50. Final stored train accuracy 0.8800 and validation 0.7083 belong to the same five-epoch history. No performance for the remaining18images is inferred. The classification-report/confusion-matrix placeholders are not measured results. Original sample predictions and BLIP report text are linked with their provenance, not regenerated.

- [Inspection Report Protocol](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/INSPECTION_REPORT_PROTOCOL.md) — `docs/research_pack/INSPECTION_REPORT_PROTOCOL.md`.
- [Report Generator](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/src/aircraft_damage/report_generator.py) — `src/aircraft_damage/report_generator.py`.
- [Metrics](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/results/metrics.json) — `results/metrics.json`.
- [Academic Research Brief](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md) — `docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md`.
- [Model Card](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/MODEL_CARD.md) — `docs/research_pack/MODEL_CARD.md`.
- [Metric Provenance Matrix](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/METRIC_PROVENANCE_MATRIX.md) — `docs/research_pack/METRIC_PROVENANCE_MATRIX.md`.
- [Inspection Report Protocol](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/INSPECTION_REPORT_PROTOCOL.md) — `docs/research_pack/INSPECTION_REPORT_PROTOCOL.md`.
- [Vision Language Limitations](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/VISION_LANGUAGE_LIMITATIONS.md) — `docs/research_pack/VISION_LANGUAGE_LIMITATIONS.md`.
- [Failure Mode Matrix](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/FAILURE_MODE_MATRIX.md) — `docs/research_pack/FAILURE_MODE_MATRIX.md`.
- [Dataset And Task Card](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/DATASET_AND_TASK_CARD.md) — `docs/research_pack/DATASET_AND_TASK_CARD.md`.
- [Reproducibility Checklist](https://github.com/ezedeem223/aircraft_damage_vgg16_blip/blob/6b327e767c0d3022f90fd5b8cf8cb7658c4aacd5/docs/research_pack/REPRODUCIBILITY_CHECKLIST.md) — `docs/research_pack/REPRODUCIBILITY_CHECKLIST.md`.

## Reproducibility and access

Public installable source, configs and archived outputs; classifier checkpoint absent. BLIP pretrained assets download on first use and were not downloaded here.

The Python package, configuration and run_demo/run_predict/run_train scripts plus Gradio are source-level interfaces. The default classifier checkpoint is absent; first-use BLIP assets require internet. No missing checkpoint was substituted or downloaded and no model was executed for this portfolio.

## Limitations

Inspection support with human review. BLIP is pretrained, not domain-fine-tuned; the classifier checkpoint is not bundled. No FAA/EASA certification, safety-critical validation, production inspection or domain-fine-tuned BLIP is claimed. Generic captions can miss damage details; human judgment is required. Cached/bounded generation mechanisms are described only where actual source supports them.

## Research directions

- Domain fine-tuning of BLIP on aircraft imagery (requires labeled aviation dataset)
- Formal evaluation of BLIP report quality (precision, recall of damage descriptors)
- Multi-class damage severity classification

These are future questions, not additional completed results. Original source attribution, dataset/model terms and scientific evidence remain at the linked repositories.
