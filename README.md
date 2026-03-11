# 
Welcome to the **QuantJulia API Showcase**! This folder contains practical examples demonstrating how to seamlessly integrate our blazing-fast Markowitz Portfolio Optimization engine into your applications, using different programming languages.

## 🌟 Why use QuantJulia API?
- **Speed & Precision**: Powered by Julia, JuMP, and Ipopt.
- **Robust**: Handles singular covariance matrices and infeasible constraints.
- **Ready-to-use**: Simply send your expected returns and covariance matrix, and get the optimal portfolio allocation back in milliseconds.

> ⚡ **Try it out now!** We offer a free-tier version of the API on RapidAPI. You can test and integrate it directly with your own data here: [QuantJulia Portfolio Optimization API on RapidAPI](https://rapidapi.com/paulo87/api/quantjulia-portfolio-optimization)

---

## 🐍 Python Example

The Python example uses the popular `requests` library to interact with the API.

### Prerequisites
```bash
pip install requests
```

### Running the Example
```bash
python python_example.py
```

---

## 🟨 JavaScript / Node.js Example

The JavaScript example uses the native `fetch` API, making it easy to run in Node.js (v18+) or modern browsers.

### Running the Example
```bash
node javascript_example.js
```

---

## 🛠️ API Payload Structure

Regardless of the language you choose, the API expects a JSON payload via a `POST` request to the `/optimize` endpoint:

```json
{
    "tickers": ["AAPL", "MSFT", "GOOGL"],
    "expected_returns": [0.12, 0.15, 0.10],
    "covariance_matrix": [
        [0.04, 0.02, 0.01],
        [0.02, 0.05, 0.02],
        [0.01, 0.02, 0.03]
    ],
    "risk_aversion": 1.0,
    "min_weight": 0.05,
    "max_weight": 0.40
}
```

### Parameters:
- `tickers` (List of Strings): Asset identifiers.
- `expected_returns` (List of Floats): Expected returns for each asset.
- `covariance_matrix` (2D List of Floats): Covariance matrix representing asset risks and correlations.
- `risk_aversion` (Float): Optional parameter to tune the risk/return trade-off. (Higher = lower risk).
- `min_weight` (Float): Minimum portfolio weight for any single asset (e.g., `0.05` for 5%).
- `max_weight` (Float): Maximum portfolio weight for any single asset (e.g., `0.40` for 40%).

Happy optimizing! 📈
