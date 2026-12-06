# ACDS GP2 - GP1 evaluation results (metrics v2.0.0)

100 attack episodes per scenario (levels low/medium/high in rotation) and 30 benign-only episodes; all policies on identical seeds.

## TC-01

| Policy | M1 detection | M2 FPR | M3 P99 ms | M4 return (95% CI) | M5 uptime | M7 AUC | actions used |
|---|---|---|---|---|---|---|---|
| DQN | 100.0% | 0.0% | 1.906 | 13.25 (12.53, 13.96) | 44.7% | 0.969 | 5 |
| PPO | 100.0% | 0.0% | 1.597 | 12.98 (12.14, 13.82) | 43.7% | 0.918 | 3 |
| Random | 40.0% | 87.5% | 1.316 | -24.17 (-26.40, -21.94) | 1.6% | 0.500 | 8 |
| RBS | 66.0% | 0.0% | 1.435 | 10.24 (9.20, 11.28) | 63.4% | 0.526 | 2 |
| RBS-ME | 66.0% | 0.0% | 1.314 | 10.24 (9.20, 11.28) | 63.4% | 0.526 | 2 |

O9 paired one-tailed t-test (H1: PPO > DQN): mean diff -0.267, t=-1.165, p=0.8767 (not significant at 0.05), Cohen's d=-0.117, bootstrap 95% CI [-0.7809639602439109, 0.14158667230751446]
Wilcoxon on checkpoint 10-episode means: W=1.0, p=0.0039 (n=10)
DQN training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 158200
PPO training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 83700

## TC-02

| Policy | M1 detection | M2 FPR | M3 P99 ms | M4 return (95% CI) | M5 uptime | M7 AUC | actions used |
|---|---|---|---|---|---|---|---|
| DQN | 98.0% | 6.1% | 2.214 | 20.88 (20.79, 20.97) | 100.0% | 0.583 | 6 |
| PPO | 99.0% | 3.7% | 1.709 | 22.27 (22.21, 22.33) | 100.0% | 0.512 | 5 |
| Random | 91.6% | 87.3% | 1.358 | -15.31 (-18.04, -12.58) | 18.5% | 0.515 | 8 |
| RBS | 0.0% | 0.4% | 1.485 | 14.04 (13.31, 14.77) | 88.4% | 0.601 | 3 |
| RBS-ME | 0.0% | 0.4% | 1.752 | 14.04 (13.31, 14.77) | 88.4% | 0.601 | 3 |

O9 paired one-tailed t-test (H1: PPO > DQN): mean diff 1.388, t=27.337, p=0.0000 (significant at 0.05), Cohen's d=2.734, bootstrap 95% CI [1.2948077809297982, 1.4928369679649423]
Wilcoxon on checkpoint 10-episode means: W=9.0, p=0.0645 (n=10)
DQN training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 100650
PPO training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 76400

## TC-03

| Policy | M1 detection | M2 FPR | M3 P99 ms | M4 return (95% CI) | M5 uptime | M7 AUC | actions used |
|---|---|---|---|---|---|---|---|
| DQN | 100.0% | 3.5% | 2.079 | 21.09 (20.93, 21.25) | 100.0% | 0.823 | 5 |
| PPO | 100.0% | 3.4% | 1.602 | 21.93 (21.84, 22.02) | 100.0% | 0.570 | 5 |
| Random | 87.7% | 87.9% | 1.436 | -15.66 (-18.78, -12.54) | 13.4% | 0.488 | 8 |
| RBS | 0.0% | 0.0% | 1.579 | 13.53 (13.35, 13.72) | 100.0% | 0.500 | 1 |
| RBS-ME | 0.0% | 0.0% | 1.442 | 13.53 (13.35, 13.72) | 100.0% | 0.500 | 1 |

O9 paired one-tailed t-test (H1: PPO > DQN): mean diff 0.838, t=12.223, p=0.0000 (significant at 0.05), Cohen's d=1.222, bootstrap 95% CI [0.712116270131197, 0.9648308509214559]
Wilcoxon on checkpoint 10-episode means: W=17.0, p=0.5703 (n=10)
DQN training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 130550
PPO training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 109600

## TC-04

| Policy | M1 detection | M2 FPR | M3 P99 ms | M4 return (95% CI) | M5 uptime | M7 AUC | actions used |
|---|---|---|---|---|---|---|---|
| DQN | 100.0% | 10.0% | 1.921 | 13.61 (12.99, 14.23) | 97.9% | 0.938 | 5 |
| PPO | 99.0% | 0.0% | 1.721 | 14.69 (14.31, 15.06) | 96.2% | 0.781 | 5 |
| Random | 77.0% | 87.8% | 1.342 | -21.85 (-24.25, -19.45) | 6.1% | 0.510 | 8 |
| RBS | 0.0% | 0.0% | 1.543 | 2.65 (-0.06, 5.36) | 74.0% | 0.637 | 2 |
| RBS-ME | 0.0% | 0.0% | 1.426 | 2.65 (-0.06, 5.36) | 74.0% | 0.637 | 2 |

O9 paired one-tailed t-test (H1: PPO > DQN): mean diff 1.079, t=2.730, p=0.0038 (significant at 0.05), Cohen's d=0.273, bootstrap 95% CI [0.36492842397447467, 1.8662114271205297]
Wilcoxon on checkpoint 10-episode means: W=22.0, p=0.6250 (n=10)
DQN training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 99800
PPO training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 131150

## TC-05

| Policy | M1 detection | M2 FPR | M3 P99 ms | M4 return (95% CI) | M5 uptime | M7 AUC | actions used |
|---|---|---|---|---|---|---|---|
| DQN | 100.0% | 27.1% | 1.839 | 21.30 (21.10, 21.49) | 99.3% | 0.835 | 8 |
| PPO | 100.0% | 40.4% | 1.608 | 21.36 (21.32, 21.41) | 100.0% | 0.800 | 4 |
| Random | 90.7% | 87.9% | 1.307 | -15.20 (-17.74, -12.65) | 15.2% | 0.473 | 8 |
| RBS | 0.0% | 0.0% | 1.438 | 0.59 (-0.49, 1.68) | 100.0% | 0.500 | 1 |
| RBS-ME | 0.0% | 0.0% | 1.374 | 0.59 (-0.49, 1.68) | 100.0% | 0.500 | 1 |

O9 paired one-tailed t-test (H1: PPO > DQN): mean diff 0.068, t=0.754, p=0.2263 (not significant at 0.05), Cohen's d=0.075, bootstrap 95% CI [-0.08330436733383124, 0.2528087425268945]
Wilcoxon on checkpoint 10-episode means: W=0.0, p=0.0020 (n=10)
DQN training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 172100
PPO training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 41850

## TC-06

| Policy | M1 detection | M2 FPR | M3 P99 ms | M4 return (95% CI) | M5 uptime | M7 AUC | actions used |
|---|---|---|---|---|---|---|---|
| DQN | 100.0% | 6.5% | 1.868 | 22.04 (21.88, 22.20) | 99.3% | 0.725 | 6 |
| PPO | 100.0% | 31.5% | 1.676 | 22.21 (22.14, 22.27) | 100.0% | 0.759 | 5 |
| Random | 91.0% | 87.9% | 1.385 | -13.42 (-15.96, -10.89) | 16.2% | 0.506 | 8 |
| RBS | 0.0% | 0.0% | 1.511 | 11.30 (10.92, 11.69) | 59.8% | 0.775 | 2 |
| RBS-ME | 0.0% | 0.0% | 1.398 | 11.30 (10.92, 11.69) | 59.8% | 0.775 | 2 |

O9 paired one-tailed t-test (H1: PPO > DQN): mean diff 0.166, t=1.946, p=0.0273 (significant at 0.05), Cohen's d=0.195, bootstrap 95% CI [0.0194873233431861, 0.3550948531084686]
Wilcoxon on checkpoint 10-episode means: W=1.0, p=0.0039 (n=10)
DQN training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 99000
PPO training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 45150

## TC-07

| Policy | M1 detection | M2 FPR | M3 P99 ms | M4 return (95% CI) | M5 uptime | M7 AUC | actions used |
|---|---|---|---|---|---|---|---|
| DQN | 100.0% | 0.0% | 1.777 | 10.77 (9.75, 11.80) | 51.8% | 0.998 | 7 |
| PPO | 100.0% | 2.1% | 1.569 | 10.43 (9.64, 11.22) | 33.4% | 0.980 | 7 |
| Random | 91.0% | 87.5% | 1.309 | -26.37 (-29.26, -23.48) | 2.9% | 0.497 | 8 |
| RBS | 66.0% | 0.0% | 1.481 | -16.15 (-19.28, -13.02) | 25.8% | 0.910 | 4 |
| RBS-ME | 66.0% | 0.0% | 1.494 | -16.12 (-19.25, -12.98) | 25.8% | 0.911 | 5 |

O9 paired one-tailed t-test (H1: PPO > DQN): mean diff -0.339, t=-1.007, p=0.8417 (not significant at 0.05), Cohen's d=-0.101, bootstrap 95% CI [-0.939126129077605, 0.3259621454692271]
Wilcoxon on checkpoint 10-episode means: W=3.0, p=0.0098 (n=10)
DQN training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 172500
PPO training: 500000 steps, checkpoints [50000, 100000, 150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000], M6 convergence step 299550

## Objectives

| Algo | O4 mean M1 (TC-01..06) | O4 every TC >= 95% | O5 max P99 ms | O6 max FPR |
|---|---|---|---|---|
| DQN | 99.7% | True | 2.214 | 27.1% |
| PPO | 99.7% | True | 1.721 | 40.4% |

O10 (every run >= 500k steps): True

Targets: M1 >= 95%, M2 <= 5%, M3 P99 <= 10.0 ms, M5 >= 98%, M6 <= 400,000, M7 >= 0.95
