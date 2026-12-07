# Object-Aware Autoregressive Video World Models

[Repository](https://github.com/ezedeem223/object-aware-video-world-models) · [Implementation](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md) · [Evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/RESEARCH_REPORT_EN.pdf)

**Source revision:** `45187e1c00d843d7e3ec508639b56b212bf185c0`. **Role:** Generative video and temporal representation research.

## Research problem

Action-conditioned video generation with discrete visual representations, frame-parallel causal dynamics and differentiable generated-history learning. A controlled Pong study separates reconstructing fine objects from predicting their motion.

## System and methods

Observed RGB64 frames become64 FSQ IDs on an8×8 grid, vocabulary 512. A four-layer width128/four-head block-causal Transformer predicts64 same-cell next IDs in parallel, with spatial/type/time encodings, action input and reward/end heads. Frames remain autoregressive. Generated IDs feed later context; RGB decoding is output only. The codec has 1,293,254 parameters (554,051 encoder and 739,203 decoder); dynamics has 937,221, totaling2,230,475. C0 is a separate D1/768 route with16 IDs, vocabulary 64 and 920,005 dynamics parameters, not TF4000 or the qualified R4 interface.

The research separates source/data qualification, representation information retention, decoder fidelity, conditional prediction, free-running dynamics and action response. Exact dependency processing uses six-coordinate necessary-condition KD-tree filters followed by full predicates and earliest witnesses, with literal missingness and bounded dense partitions. An independent integer-interval implementation checked780 finite root pairs and 25 edges, finding zero false/missed edges in that certificate. The source-family coverage gate still failed; finite exactness is not held-out source qualification.

Representation recovery includes collapse forensics, continuous/discrete controls, TRAIN-only mature-feature fitting, staged adaptation and FSQ. R4 refines only the decoder with encoder/FSQ frozen. C3/C4 implement functional recurrent KV autograd, hard-forward surrogate gradients and frozen-decoder input gradients. Global denominators, gradient synchronization, accumulation and scheduled restoration preserve model/Adam/sampler/per-rank RNG state in FP32 on two T4 ranks. Complete-block caching and generated-history re-prime are distinguished from the differentiable training cache.

## Selected contributions

- Exact finite source-dependency graphs: necessary-condition KD-tree filtering, full predicates, earliest witnesses, literal missingness and an independent integer-interval verifier.
- TRAIN-only mature-feature fitting, continuous/discrete controls, FSQ and staged object-aware representation recovery; encoder/FSQ-frozen decoder refinement.
- Block-causal four-layer dynamics with spatial/type/time encodings, action conditioning, reward/end heads and 64 visual IDs predicted in parallel within each autoregressive frame.
- Differentiable generated-history learning with functional recurrent KV graphs, hard-forward surrogate gradients and gradients through frozen-decoder inputs.
- Globally normalized two-rank FP32 optimization and exact model/Adam/sampler/per-rank RNG checkpoint continuation.
- Complete-block caching, generated-ID-only re-prime, scoped cold/warm inference and family→parent→arm counterfactual evaluation.
- Six technical pillars, all 21 mapped contribution units and 43 original claim IDs remain inspectable in the released implementation map.

## Findings and evidence

- **60.24% — lower ball reconstruction MAE.** R3 → R4 · exposed TRAIN · encoder/FSQ frozen. [Evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/results/README.md).
- **16,384 — retained dynamics updates.** C3 → C4, one lineage · two active T4 ranks. [Evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/RESEARCH_REPORT_EN.md).
- **2.23M — model parameters.** 2,230,475 total · experimental R4 + C3/C4. [Evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/ARCHITECTURE.md).
- **44.42 — frames / summed request-second.** C4 · 1,760 frames / 39.622185622 s · 55 H32 requests · cold included. [Evidence](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/results/README.md).

**Qualified representation:** ball RGB[0,1] MAE 0.0304095285→0.0120899193 (60.24% lower), background0.00514039→0.00311369 (39.43% lower), R3→R4 on registered exposed TRAIN with encoder/FSQ frozen. R4 completed 2,793 retained global decoder updates/44,686 draws over 22,343 canonical frame owners. Ten original representation conditions and six preservation requirements passed. D2 retained lower background/whole-image errors. Finite interface/token checks do not establish unavailable full-cache equivalence.

**Dynamics and contrary evidence:** C3 completed 8,192 updates; C4 warm-started it with a fresh optimizer and completed another8,192:16,384 in one lineage. Assignment gain0.00000635→0.00741952 and signed-effect improvement0.00000856→0.00672172 improved; H8 token-change recall 21.79%→38.82% is a token diagnostic. H8 ball MAE worsened0.166974→0.183460; player and absolute matched bounds also failed. C4_COMPLETE_NOT_ADOPTED / NO_UPGRADE; C0 remains the registered presentation reference. Ordinary support 55 arms/20 parents/9 families, positive31 contrasts/16 parents/7 families, eight null anchors; all 39 evaluated action pairs were exposed. Missing/undefined values remain distinct from zero.

**Measured inference:**1,760 frames/39.622185622 summed request-seconds =44.42 frames/request-second across 55 H32 requests, cold included. Median decoded step 18.2503 ms, p9028.0926 ms, maximum 774.872 ms. These are scoped C4 GPU-request measures, not an end-to-end real-time guarantee or cross-device speedup. Historical CPU profiling and disposable topology measurements remain separate. Independent saved-output verification compared49,739 scalar items; it is not independent training replication. The release retains189 aggregate rows,63 native rows,43 original CL claims and 21 mapped units. Its35 hosted evidence/source-contract tests(6+29) are engineering checks, not neural qualification.

- [Research Report En](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/RESEARCH_REPORT_EN.pdf) — `docs/RESEARCH_REPORT_EN.pdf`.
- [Implementation](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/IMPLEMENTATION.md) — `docs/IMPLEMENTATION.md`.
- [Source / Results](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/results/README.md) — `results/README.md`.
- [Research Brief En](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/RESEARCH_BRIEF_EN.pdf) — `docs/RESEARCH_BRIEF_EN.pdf`.
- [Architecture](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/ARCHITECTURE.md) — `docs/ARCHITECTURE.md`.
- [Evidence Access](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/EVIDENCE_ACCESS.md) — `docs/EVIDENCE_ACCESS.md`.
- [Reproducibility](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/REPRODUCIBILITY.md) — `REPRODUCIBILITY.md`.
- [Contributions And Provenance](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/CONTRIBUTIONS_AND_PROVENANCE.md) — `docs/CONTRIBUTIONS_AND_PROVENANCE.md`.
- [Claims Evidence Matrix](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/CLAIMS_EVIDENCE_MATRIX.md) — `docs/CLAIMS_EVIDENCE_MATRIX.md`.
- [Expansion Value Map](https://github.com/ezedeem223/object-aware-video-world-models/blob/45187e1c00d843d7e3ec508639b56b212bf185c0/docs/EXPANSION_VALUE_MAP.md) — `docs/EXPANSION_VALUE_MAP.md`.

## Reproducibility and access

Public source, scalar evidence, reports and original figures; weights, raw data, ROM/state and game-derived media are not distributed.

Explore released scalar evidence without a model; inspect the implementation/configuration maps; reproduce neural execution only with trusted external assets, dependencies and applicable permissions. Original Simulusion/IRIS/FSQ/parallel-observation attribution and notices remain. Historical isolated CPU18fixtures and one trusted C0 technical request are separate from public35-test CI and scientific training.

## Limitations

Exposed TRAIN reconstruction qualification; mixed future-dynamics findings. C4 was not adopted; held-out generalization is not established. Qualified true-code reconstruction is not a universal world model. Sequential multi-factor changes are not isolated ablations; action responsiveness is not validated physical control. No independent held-out generalization, text/camera conditioning,3Dtransfer or production interaction is established.

## Research directions

- Independently qualified trajectory generalization
- Representation/objective/exposure disentanglement

These are future questions, not additional completed results. Original source attribution, dataset/model terms and scientific evidence remain at the linked repositories.
