# Success Adeyiwola — Data Scientist & Backend Engineer Portfolio

Personal portfolio website built from the CV of **Success Adeyiwola** (`Data Scientist | Backend Engineer`, Lagos, Nigeria).

## Key Highlights Included

- **Hero & Telemetry Dossier**: Summarizes core benchmarks (`10,127` banking records analyzed, `0.918` leakage-audited ROC AUC vs. `0.989` raw, `0.83` F1-score / `88%` diabetic class accuracy on Streamlit, and leadership of `6` backend engineers).
- **End-to-End Case Studies**:
  1. **Credit Card Customer Churn Prediction & FastAPI MLOps** (`github.com/Adeyiwolasuccess/churn-mlops`) — featuring an interactive **Leakage Audit Inspector** comparing the `0.918` leakage-checked run, the `0.989` full-feature run, and the stratified dummy baseline.
  2. **Diabetes Risk Predictor** (`diabetes-risk-predictor-ap.streamlit.app` & `github.com/Adeyiwolasuccess/diabetes-risk-predictor`) — highlighting custom leakage-safe `scikit-learn` pipelines and Logistic Regression vs. Random Forest tuning.
  3. **Codveda Technologies Multi-Domain Data Science Suite** (`github.com/Adeyiwolasuccess/Codveda_Internship`) — interactive 4-tab explorer covering the 506-row Boston Housing regression study ($R^2 = 0.89$, CV $0.87$ vs. $0.69$), US Retail Sales forecasting (`1992–2026` via SARIMA & Holt-Winters), 732-post NLP sentiment classification (`84–86%` accuracy vs. `67%` baseline, with honest documentation of the weak Neutral class `F1 0.14–0.21`), and `requests`/`BeautifulSoup` web scrapers (`1,000` books & `100` quotes).
- **Interactive FastAPI `/predict` Sandbox**: Simulates how the `uv`-packaged `churn-mlops` service processes customer feature vectors and K-Means cluster assignments through a separated `fit/apply` pipeline.
- **Filterable Technical Stack, Experience Timeline, Education & Certifications**: Complete coverage of Codveda Technologies, Next (Technical Lead), Abba House of Grace (Head of Finance), University of the People (B.Sc. Computer Science), TS Academy, and ALX programs.
- **Dual Theme (`Carbon Slate` Dark & `Paper` Light Mode)** + **Downloadable CV (`Success_Adeyiwola_CV.pdf`)**.

## Running Locally

Open `index.html` directly in any browser, or serve the folder locally with Python:

```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.
