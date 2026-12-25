# Zippto Night Owl Analysis

## Project Overview
An end-to-end data analytics project analysing Zippto's night-time food delivery operations. The project explores order trends, customer behaviour, delivery performance, refunds, revenue, and profitability.

## Business Objective
Evaluate the performance and profitability of night-time operations (00:00–04:00 IST) and identify opportunities for improvement.

## Analysis Period
28 September 2026 – 22 November 2026

## Tools & Technologies
- Python
- Pandas
- Matplotlib
- Jupyter Notebook
- SQL (project workspace)
- ReportLab
- VS Code

## Project Structure
```text
Zippto_Night_Owl_Analysis/
├── data/
│   ├── raw/
│   ├── processed/
│   └── outputs/
├── notebooks/
├── src/
├── sql/
├── dashboard/
├── reports/
├── docs/
├── README.md
├── requirements.txt
└── .gitignore
```

## Key Findings
- 316,981 delivered orders after cleaning.
- Night orders accounted for 16.89% of delivered orders since launch.
- Night AOV was ₹475.08 compared with ₹575.30 during the day.
- Night on-time delivery was 80.31%, compared with 66.58% during the day.
- Night contribution margin was -₹21.52 per order after fixed store costs.
- Night customer repeat rate was 85.72%.
- Night refund rate was 2.72%, compared with 1.81% during the day.
- Free-delivery experiment group showed a 14.85% lift in night orders per assigned user.

## Visualizations
Eight charts are available in the `reports/` folder.

## Final Report
See `reports/Zippto_Night_Owl_Final_Report.pdf`.

## Conclusion
Night operations show strong delivery performance and customer repeat behaviour, but profitability remains a challenge due to lower AOV, higher refunds, and fixed store costs. Improving night-time unit economics should be a priority before scaling operations.