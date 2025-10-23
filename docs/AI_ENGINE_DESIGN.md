# AI & Insight Engine Design

## Overview
Rule-based → ML-ready architecture.

## Danger Points
1. **Low Emergency Fund**: current < 3 × monthly expenses
2. **High Weekend Spend**: weekend avg > 40% weekday avg
3. **Bill Due Soon**: due in 7 days

## AI Recommendations
- **Behavioral**: "You’re spending 30% more on dining"
- **Goal Acceleration**: "Increase SIP to ₹8,500"
- **Product**: "20% Home Loan discount in Bangalore"

## Future Roadmap
| Phase | Capability |
|------|------------|
| v1.0 | Rule-based engine |
| v1.5 | Anomaly detection (Z-score) |
| v2.0 | Forecasting (LSTM for spend prediction) |
| v2.5 | Personalization (Clustering + NLP) |

## Data for ML
- `behavior_tracking` logs all user actions
- Exportable via `/admin/export-data`