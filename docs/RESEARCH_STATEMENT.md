# Research statement

<a id="research-direction"></a>
<a id="flagship-research-ecg-image-to-signal-reconstruction"></a>
<a id="supporting-research-remote-sensing-and-comparative-architecture-evaluation"></a>
<a id="applied-range-vision-language-sustainability-and-environmental-ml"></a>
<a id="where-this-is-heading"></a>

## Mohamad Sabbagh

I am a Computer Science undergraduate interested in how visual representations support prediction, generation and efficient learning systems. I develop and evaluate machine learning systems where the input is imperfect, useful detail is easy to lose and a persuasive output is not sufficient evidence of correct behavior. My work connects generative video, biomedical reconstruction, comparative vision, multimodal integration and statistical learning through concrete algorithms, measured results and inspectable software.

### Visual representations and temporal prediction

In [Object-Aware Autoregressive Video World Models](../project_briefs/WORLD_MODELS_BRIEF.md), I investigated fine-object retention and action-conditioned prediction in the controlled Pong setting. The project implements CNN–FSQ–CNN representations and a four-layer frame-parallel causal Transformer. Generated discrete IDs become future context; decoded images are outputs rather than re-encoded feedback. Functional recurrent caches, hard-forward surrogate gradients, frozen-decoder input gradients and globally normalized two-rank FP32 optimization connect model objectives to executable numerical systems.

The strongest measured result is a frozen-interface decoder refinement: ball reconstruction MAE decreased60.24% from R3 to R4 on exposed TRAIN, while the encoder/FSQ remained frozen. This passed the original representation and preservation conditions. The later C4 dynamics intervention improved selected action-response signals but worsened ball error and failed joint qualification, so it was not adopted. C3 and C4 completed 16,384 retained global dynamics updates in one lineage. These findings motivate a sharper distinction between retaining information, reconstructing it and predicting how it evolves; they do not establish held-out physical generalization. Exact source-dependency algorithms and independent saved-output checks made failures and evidence boundaries inspectable alongside successes.

### Reconstruction, numerical methods and controlled evaluation

The [ECG reconstruction pipeline](../project_briefs/ECG_BRIEF.md) turns scanned or photographed12-lead sheets into calibrated waveforms. YOLO detection, EfficientNet-B3 U-Net/scSE segmentation with a ResNet50 fallback, grid calibration, Viterbi extraction, signal filtering and strict export validation expose the numerical decisions between pixels and time series. A dual-anchor design preserves structural and performance lineage without equating notebook history with current runtime validation.

Its synthetic workbench provides parametric ECG-like cases, scoring, QC, a failure atlas and compatibility/asset-readiness tooling. The difficult question is how to characterize reconstruction error when paired clinical images and signals are unavailable. Synthetic evaluation is useful for controlled disturbances and software contracts; it does not validate clinical accuracy. Paired clinical benchmarking, scanned-image domain shift and synthetic-to-real transfer remain future research directions under appropriate data-use controls.

### Comparative vision, multimodal systems and statistical learning

The [satellite project](../project_briefs/SATELLITE_BRIEF.md) preserves four CNN and CNN–ViT routes across TensorFlow/Keras and PyTorch. Convolutional feature extraction, token/attention interfaces, data-loading strategies and historical comparison artifacts reveal the practical differences between implementations. Checkpoint and metric provenance prevent a historical comparison from being mistaken for an isolated causal study of attention. Agricultural land classification also motivates future multi-temporal and cross-dataset evaluation.

[Aircraft inspection support](../project_briefs/AIRCRAFT_BRIEF.md) connects VGG16 classification to pretrained BLIP captions and structured reports through configurable Python interfaces and explicit human review. The archived Keras/PyTorch bridge and maintained lazy-loading/fallback paths illustrate different integration choices. [Waste classification](../project_briefs/WASTE_BRIEF.md) adds a directly available trained checkpoint and prediction interface: recorded accuracy rose79%→83% on the same100-image subset, with the original stored-output scope retained. Calibration, interpretability, failure modes and sustainability boundaries remain part of model delivery.

The [rainfall workflow](../project_briefs/RAINFALL_BRIEF.md) extends this approach to tabular environmental ML: feature and target contracts, LR/RF/XGBoost, configurable search and packaged probability outputs. Separate historical metrics and confusion-matrix records, RF overfitting and unexecuted temporal-validation protocols make the statistical uncertainty explicit. Documenting a leakage risk is not evidence that a temporal benchmark has been passed.

### Questions I want to pursue

I want to understand when a representation supports controllable, coherent future prediction and when apparent fidelity hides state aliasing or fragile dynamics. Efficient inference, distribution shift, conditioning beyond discrete actions and evaluation over long horizons are central interests. Egocentric video, continual learning and 3D/camera-conditioned generation are future directions, not capabilities demonstrated here. Across medical, remote-sensing, sustainability and environmental applications, I aim to build algorithms and experiments that reveal where systems fail as clearly as where they improve.

[Selected overview](ONE_PAGE_RESEARCH_DOSSIER.md) · [Evidence and source revisions](EVIDENCE_TRACEABILITY_MATRIX.md) · [Research reading guide](PROFESSOR_READING_PATH.md)
