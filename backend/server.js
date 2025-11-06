const express = require('express');
const cors = require('cors');

const app = express();
const PORTA = 5001;

app.use(cors());

const dadosBarra = [
  ['Cidade', 'Vendas 2024'],
  ['Lisboa', 2000],
  ['Porto', 1450],
  ['Coimbra', 900],
  ['Faro', 1120],
];

const dadosLinha = [
  ['Mês', 'Visitantes'],
  ['Jan', 150],
  ['Fev', 180],
  ['Mar', 230],
  ['Abr', 300],
  ['Mai', 280],
];

const dadosPizza = [
  ['Tarefa', 'Horas por Dia'],
  ['Trabalho', 11],
  ['Comer', 2],
  ['Estudar', 2],
  ['Redes Sociais', 2],
  ['Dormir', 7],
];

app.get('/api/dados-barra', (req, res) => {
  res.json(dadosBarra);
});

app.get('/api/dados-linha', (req, res) => {
  res.json(dadosLinha);
});

app.get('/api/dados-pizza', (req, res) => {
  res.json(dadosPizza);
});

app.listen(PORTA, () => {
  console.log(`Servidor backend a correr em http://localhost:${PORTA}`);
});