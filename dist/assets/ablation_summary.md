# GP1 §4.7.2 ablation study (PPO, 200k steps, 50 episodes per scenario, averaged over TC-01..TC-07)

| Variant | Description | detection (M1) | FPR (M2) | return (R1) (M4) | uptime (M5) | AUC (M7) |
|---|---|---|---|---|---|---|
| R1 | full reward (GP1 defaults) | 0.977 | 0.157 | 16.716 | 0.811 | 0.860 |
| R2 | no false-positive penalty | 0.963 (-1.5%) | 1.000 (+538.6%) | 3.262 (-80.5%) | 0.856 (+5.5%) | 0.420 (-51.2%) |
| R3 | no service-disruption penalty | 0.994 (+1.8%) | 0.115 (-26.5%) | 16.639 (-0.5%) | 0.753 (-7.1%) | 0.853 (-0.8%) |
| R4 | detection + attack-success only | 0.891 (-8.8%) | 1.000 (+538.6%) | -13.507 (-180.8%) | 0.466 (-42.6%) | 0.479 (-44.3%) |
| R5 | equal weights | 0.723 (-26.0%) | 0.219 (+39.9%) | 15.212 (-9.0%) | 0.871 (+7.3%) | 0.901 (+4.7%) |
| R6 | Rule-Based System baseline | 0.189 (-80.7%) | 0.001 (-99.7%) | 5.304 (-68.3%) | 0.734 (-9.6%) | 0.635 (-26.1%) |

Percent change is relative to R1. Lower is better for M2 (FPR); higher is better for the others.
