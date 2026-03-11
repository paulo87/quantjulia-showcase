const fetch = require('node-fetch'); // Ou usar o fetch nativo no Node.js >= 18

// URL da nossa API na produção (Fly.io)
const API_URL = "https://quantjulia-api.fly.dev/optimize";

// Dados da carteira (Retornos esperados e Matriz de Covariância)
const payload = {
    tickers: ["AAPL", "MSFT", "GOOGL"],
    expected_returns: [0.12, 0.15, 0.10],
    covariance_matrix: [
        [0.04, 0.02, 0.01],
        [0.02, 0.05, 0.02],
        [0.01, 0.02, 0.03]
    ],
    risk_aversion: 1.0,
    min_weight: 0.05, // Nenhuma posição menor que 5%
    max_weight: 0.40  // Nenhuma posição maior que 40%
};

async function optimizePortfolio() {
    console.log("🚀 Solicitando otimização para a QuantJulia API...");

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Erro na requisição: ${response.status} - ${errorText}`);
        }

        const result = await response.json();
        
        console.log("\n✅ Otimização concluída com sucesso!");
        console.log("\n📊 Alocação de Ativos Sugerida:");
        
        for (const [ticker, weight] of Object.entries(result.allocation)) {
            console.log(`  - ${ticker}: ${(weight * 100).toFixed(2)}%`);
        }

    } catch (error) {
        console.error("\n❌", error.message);
    }
}

optimizePortfolio();
