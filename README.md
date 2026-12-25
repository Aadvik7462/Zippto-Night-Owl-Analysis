# Zippto Night Owl Analysis

An end-to-end data analytics project investigating whether Zippto's late-night grocery delivery operations are operationally successful and financially sustainable.

## 🚀 Live Dashboard

Explore the interactive dashboard with city, hour-band, week, and experiment-group filters:

**[View Live Dashboard](https://zippto-night-owl-analysis.netlify.app/)**

## 📌 Project Overview

This project analyses Zippto's night-time delivery operations using order, customer, store, rider, refund, and experiment data.

The analysis explores order trends, customer behaviour, delivery performance, refunds, revenue, unit economics, and the impact of a free-delivery experiment.

## 🎯 Business Objective

Evaluate the performance and profitability of night-time operations (00:00–04:00 IST), identify the key drivers of contribution margin, and determine whether free delivery improves business performance.

## 📅 Analysis Period

28 September 2026 – 22 November 2026

## 🛠️ Tools & Technologies

- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Jupyter Notebook
- SQL (project workspace)
- ReportLab
- VS Code
- HTML, CSS, JavaScript, and Plotly.js
- Netlify

## 📂 Project Structure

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
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── dashboard_summary.csv
│   └── customer_kpi_summary.csv
├── reports/
│   ├── visualizations/
│   └── Zippto_Night_Owl_Final_Report.pdf
├── docs/
├── README.md
├── requirements.txt
└── .gitignore
```

## 📊 Key Findings

### Overall Business Performance

- 316,981 delivered orders remained after data cleaning.
- Night orders accounted for 16.89% of delivered orders since launch.
- Night AOV was ₹475.08, compared with ₹575.30 during the day.
- Night on-time delivery was 80.31%, compared with 66.58% during the day.
- Night refund rate was 2.72%, compared with 1.81% during the day.
- Night customer repeat rate was 85.72%.

### Night-time Profitability

- Average night contribution before fixed store costs was ₹48.71 per order.
- After allocating fixed night-store costs, night contribution was -₹21.52 per order.
- Total night contribution after fixed store costs was approximately -₹6.32 lakh.

### Free-Delivery Experiment

The experiment compared customers assigned to free delivery with a control group.

- Night orders per assigned customer increased by 14.85% in the free-delivery group.
- Conversion difference was not statistically significant (p = 0.3773).
- AOV difference was not statistically significant (p = 0.7072).
- Contribution before fixed store costs decreased by ₹12.48 per assigned customer in the free-delivery group.
- The contribution difference was statistically significant (p < 0.001).
- Weekly results showed the order-frequency lift declining towards zero by week eight, consistent with a novelty-effect pattern.

**Business implication:** Free delivery increased night order frequency but did not demonstrate a significant conversion or AOV improvement, while significantly reducing contribution per assigned customer.

## 📈 Visualizations

Eight analytical charts are included in the `reports/` folder:

1. Night vs Day Orders
2. Night vs Day AOV
3. Night vs Day On-Time Delivery
4. Night vs Day Contribution Margin
5. Net GMV by City
6. Night vs Day Refund Rate
7. Night Customer Repeat Rate
8. Free-Delivery Experiment Results

## 📑 Final Report

The complete analysis, business recommendations, CFO memo, and AI judgment section are available in the final report:

[View Final PDF Report](reports/Zippto_Night_Owl_Final_Report.pdf)

## 💡 Conclusion

Zippto's night-time operations demonstrate promising customer engagement and relatively strong delivery performance. However, lower average order value, higher refund rates, expensive rider operations, and fixed night-store costs result in negative overall contribution.

The free-delivery experiment also indicates that increasing order frequency alone does not guarantee improved profitability.

Zippto should focus on improving night-time unit economics, reducing refunds and delivery costs, and testing more targeted incentives before expanding night-time operations.

## 🔒 Data Privacy

Raw dataset files are excluded from this public repository. The repository contains analytical code, notebooks, visualizations, reports, and aggregated dashboard data.

---

**Project:** Zippto Night Owl Analysis  
**Focus:** Business Analytics | Data Cleaning | Unit Economics | Experiment Analysis | Data Visualization