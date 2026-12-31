# Out-of-Sample Retention Calculator

**Compare an in-sample strategy performance metric with a comparable out-of-sample metric and calculate retained performance.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/walk-forward-validator/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/walk-forward-validator/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the calculator](https://shimrana00-ux.github.io/walk-forward-validator/)**

## Inputs

- In-sample performance metric
- Out-of-sample performance metric

Both values must use the same units and definition. The in-sample value must be positive; the out-of-sample value must be non-negative.

## Calculations

- **Retention:** out-of-sample metric ÷ in-sample metric × 100.
- **Relative change:** (out-of-sample metric − in-sample metric) ÷ in-sample metric × 100.

A positive relative change means the out-of-sample metric is higher; a negative value indicates decay.

## Important limitations

This is a two-number ratio calculator, not a full walk-forward validation engine, a Probability of Backtest Overfitting (PBO) model, or a statistical significance test. It does not process time series, rolling windows, trade-level returns, parameter searches, transaction costs, or market regimes. It cannot establish whether a strategy is robust or whether its out-of-sample result is statistically meaningful. Use independently selected data and comparable performance metrics.

## Run locally

Open `index.html` in a modern browser. No account or API key is required.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/).

## License

MIT — see [LICENSE](LICENSE).
