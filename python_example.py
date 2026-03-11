import requests
import json

# URL da nossa API na produção (Fly.io)
API_URL = "https://quantjulia-api.fly.dev/optimize"

# Dados da carteira (Retornos esperados e Matriz de Covariância)
payload = {
    "tickers": ["AAPL", "MSFT", "GOOGL"],
    "expected_returns": [0.12, 0.15, 0.10],
    "covariance_matrix": [
        [0.04, 0.02, 0.01],
        [0.02, 0.05, 0.02],
        [0.01, 0.02, 0.03]
    ],
    "risk_aversion": 1.0,
    "min_weight": 0.05, # Nenhuma posição menor que 5%
    "max_weight": 0.40  # Nenhuma posição maior que 40%
}

headers = {
    "Content-Type": "application/json"
}

print("🚀 Solicitando otimização para a QuantJulia API...")

try:
    response = requests.post(API_URL, json=payload, headers=headers)
    response.raise_for_status()  # Levanta erro se o status não for 200
    
    result = response.json()
    print("\n✅ Otimização concluída com sucesso!")
    print("\n📊 Alocação de Ativos Sugerida:")
    
    for ticker, weight in result.get("allocation", {}).items():
        print(f"  - {ticker}: {weight * 100:.2f}%")

except requests.exceptions.RequestException as e:
    print(f"\n❌ Erro na requisição: {e}")
    if hasattr(e, 'response') and e.response is not None:
        print(f"Detalhes: {e.response.text}")
