# Rainfall Prediction in Australia using Classical Machine Learning

<a id="rainfall-project-brief"></a>
<a id="project-goal"></a>
<a id="verified-implementation"></a>
<a id="finalized-strengthening--rainfall-research-evidence-pack"></a>
<a id="safe-claims-with-required-caveats"></a>
<a id="what-must-not-be-claimed"></a>
<a id="future-extensions-not-current-claims"></a>
<a id="why-these-evidence-pack-components-matter"></a>

[Repository](https://github.com/ezedeem223/rainfall-prediction-classifier) · [Implementation](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/src/rainfall_prediction/train.py) · [Evidence](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md)

**Source revision:** `12edc03ce8b3c664af731abc087b718014222eae`. **Role:** Statistical modeling, data engineering and evaluation methodology.

## Research problem

Australian next-day rainfall classification (RainTomorrow) using Logistic Regression, Random Forest and XGBoost, with structured preprocessing, model selection, packaged training/inference interfaces and a documented temporal-split and leakage-risk audit.

## System and methods

The maintained package predicts Australian RainTomorrow from weatherAUS.csv. The archived Melbourne/MelbourneAirport/Watsonia notebook uses a separate same-day RainToday framing; it is not interchangeable evaluation support. Current preprocessing drops missing rows, derives season from Date, applies OneHotEncoder(handle_unknown=ignore) to categorical variables and StandardScaler to numerical variables in a ColumnTransformer/Pipeline. Feature order, target encoding and saved bundle contracts support CSV/JSON probability output.

Logistic Regression, Random Forest and XGBoost have config-driven train/evaluate/predict interfaces and package/tests. The source grid contains4 LR +12 RF +16 XGBoost combinations =32, with five folds configured. This is a source/configuration count, not evidence of a newly completed 160-fit run. The joblib bundle records the pipeline, target encoder and feature columns. Model selection uses the configured test-accuracy criterion; selecting on this split is a methodological limitation, not a pristine held-out benchmark.

The evidence pack preserves feature_importance.png, historical metrics, interpretability/calibration protocols, Error Analysis Playbook, temporal-validation protocol, leakage/split risk audit and reproducibility checklist. Future temporal cross-validation and fresh benchmarks remain separate from the archived random-split workflow.

## Selected contributions

- Australian RainTomorrow task with a separately documented Melbourne-area same-day archived notebook variant.
- Date-to-season features, missing-value handling, numerical StandardScaler and categorical OneHotEncoder in a ColumnTransformer/Pipeline, with unknown-category behavior explicit.
- Logistic Regression, Random Forest and XGBoost interfaces; 32 configured grid combinations with five folds, not a newly executed 160-fit claim.
- Joblib model bundle preserves the fitted pipeline, target encoder and input feature contract; CSV/JSON prediction supports class probabilities.
- Separate original README metrics and confusion-matrix-derived metrics; RF overfitting, missing archived XGBoost training cells and temporal leakage risks retained.
- Feature-importance artifact, interpretability and calibration/thresholding protocols, Error Analysis Playbook, temporal-validation protocol and leakage/split risk audit.

## Findings and evidence

- **32 × 5 — configured search combinations × folds.** Source configuration · not a newly executed search. [Evidence](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/configs/train.yaml).

Two distinct historical records remain separate. Original README-reported test accuracies are LR0.8424, RF0.8428 and XGBoost0.8519; RF train accuracy 0.9999 highlights overfitting. XGBoost training cells are absent from the tracked notebook, so its row remains reported historical evidence, not source-rederived training. The preserved confusion matrices give LR0.830026455026455 and RF0.8478835978835979 on their1512-entry exports; they are not substituted for the README records. Feature importance is an existing stored artifact, not a fresh interpretation run. Documenting temporal/leakage/calibration protocols does not establish executed temporal generalization or resolved leakage.

- [Leakage And Split Risk Audit](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md) — `docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md`.
- [Train](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/src/rainfall_prediction/train.py) — `src/rainfall_prediction/train.py`.
- [Metrics](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/results/metrics.json) — `results/metrics.json`.
- [Academic Research Brief](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md) — `docs/research_pack/ACADEMIC_RESEARCH_BRIEF.md`.
- [Model Card](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/MODEL_CARD.md) — `docs/research_pack/MODEL_CARD.md`.
- [Metric Provenance Matrix](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/METRIC_PROVENANCE_MATRIX.md) — `docs/research_pack/METRIC_PROVENANCE_MATRIX.md`.
- [Dataset And Task Card](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/DATASET_AND_TASK_CARD.md) — `docs/research_pack/DATASET_AND_TASK_CARD.md`.
- [Temporal Validation Protocol](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/TEMPORAL_VALIDATION_PROTOCOL.md) — `docs/research_pack/TEMPORAL_VALIDATION_PROTOCOL.md`.
- [Leakage And Split Risk Audit](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md) — `docs/research_pack/LEAKAGE_AND_SPLIT_RISK_AUDIT.md`.
- [Interpretability Protocol](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/INTERPRETABILITY_PROTOCOL.md) — `docs/research_pack/INTERPRETABILITY_PROTOCOL.md`.
- [Calibration And Thresholding Protocol](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/CALIBRATION_AND_THRESHOLDING_PROTOCOL.md) — `docs/research_pack/CALIBRATION_AND_THRESHOLDING_PROTOCOL.md`.
- [Error Analysis Playbook](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/ERROR_ANALYSIS_PLAYBOOK.md) — `docs/research_pack/ERROR_ANALYSIS_PLAYBOOK.md`.
- [Reproducibility Checklist](https://github.com/ezedeem223/rainfall-prediction-classifier/blob/12edc03ce8b3c664af731abc087b718014222eae/docs/research_pack/REPRODUCIBILITY_CHECKLIST.md) — `docs/research_pack/REPRODUCIBILITY_CHECKLIST.md`.

## Reproducibility and access

Public package, configs and historical outputs; no raw weather dataset or default trained joblib checkpoint is bundled.

The original dataset path, config and training/evaluate/predict package routes are documented. No raw data or default joblib checkpoint is distributed. Reproduction requires a local authorized weather dataset and a newly trained or trusted bundle matching feature/target contracts; no such training was done here.

## Limitations

Historical metrics and documented protocols; temporal validation has not been demonstrated by the preserved runs. Random splitting, selection on test accuracy and historical task/provenance differences constrain interpretation. No leakage-free temporal generalization, climate-science novelty or operational forecasting/API service is claimed.

## Research directions

- Fresh training rerun with weatherAUS.csv if dataset available (replaces historical metrics)
- Deep learning baseline comparison
- Temporal cross-validation to address leakage risk

These are future questions, not additional completed results. Original source attribution, dataset/model terms and scientific evidence remain at the linked repositories.
