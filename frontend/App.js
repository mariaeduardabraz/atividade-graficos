import React, { useState, useEffect } from 'react';
import { Chart } from 'react-google-charts';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5001';

function App() {
  const [dadosBarra, setDadosBarra] = useState(null);
  const [dadosLinha, setDadosLinha] = useState(null);
  const [dadosPizza, setDadosPizza] = useState(null);

  const buscarDados = async () => {
    try {
      const [respostaBarra, respostaLinha, respostaPizza] = await Promise.all([
        axios.get(`${API_URL}/api/dados-barra`),
        axios.get(`${API_URL}/api/dados-linha`),
        axios.get(`${API_URL}/api/dados-pizza`),
      ]);

      setDadosBarra(respostaBarra.data);
      setDadosLinha(respostaLinha.data);
      setDadosPizza(respostaPizza.data);
    } catch (error) {
      console.error('Erro ao buscar dados da API:', error);
    }
  };

  useEffect(() => {
    buscarDados();
  }, []);

  if (!dadosBarra || !dadosLinha || !dadosPizza) {
    return <div className="loading">A carregar dados...</div>;
  }

  return (
    <div className="App">
      <h1>Dashboard - Google Charts em React</h1>

      <div className="container-graficos">
        {/* Gráfico de Barras */}
        <div className="grafico">
          <Chart
            chartType="Bar"
            width="100%"
            height="400px"
            data={dadosBarra}
            options={{
              title: 'Vendas por Cidade',
              chartArea: { width: '70%' },
              hAxis: { title: 'Vendas', minValue: 0 },
              vAxis: { title: 'Cidade' },
            }}
          />
        </div>

        {/* Gráfico de Linha */}
        <div className="grafico">
          <Chart
            chartType="LineChart"
            width="100%"
            height="400px"
            data={dadosLinha}
            options={{
              title: 'Visitantes por Mês',
              hAxis: { title: 'Mês' },
              vAxis: { title: 'Nº de Visitantes' },
              legend: { position: 'bottom' },
            }}
          />
        </div>

        {/* Gráfico de Pizza */}
        <div className="grafico">
          <Chart
            chartType="PieChart"
            width="100%"
            height="400px"
            data={dadosPizza} 
            options={{
              title: 'Distribuição de Tarefas Diárias',
              is3D: true, 
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default App;