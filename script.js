// Exercício 1
function formatarDataAtual() {
  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, '0');
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const ano = hoje.getFullYear();
  document.getElementById('res1').textContent = `${dia}/${mes}/${ano}`;
}
 
// Exercício 2
function calcularIdade(dataNascimento) {
  const nascimento = new Date(dataNascimento);
  const hoje = new Date();
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const m = hoje.getMonth() - nascimento.getMonth();
  if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) idade--;
  return idade;
}
function calcularIdadeInput() {
  const data = document.getElementById('nasc2').value;
  const idade = calcularIdade(data);
  document.getElementById('res2').textContent = `Idade: ${idade} anos`;
}
 
// Exercício 3
function ehFimDeSemana(data) {
  const d = new Date(data);
  const dia = d.getDay();
  return dia === 0 || dia === 6;
}
function ehFimDeSemanaInput() {
  const data = document.getElementById('data3').value;
  const fimDeSemana = ehFimDeSemana(data);
  document.getElementById('res3').textContent = fimDeSemana ? 'É fim de semana' : 'Não é fim de semana';
}
 
// Exercício 4
function sortearNumero(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function sortearNumeroInput() {
  const min = Number(document.getElementById('min4').value);
  const max = Number(document.getElementById('max4').value);
  if (min > max) {
    document.getElementById('res4').textContent = 'O mínimo deve ser menor que o máximo.';
    return;
  }
  const sorteado = sortearNumero(min, max);
  document.getElementById('res4').textContent = `Número sorteado: ${sorteado}`;
}
 
// Exercício 5
function calcularPrecoComDesconto(preco, porcentagem) {
  const novoPreco = preco * (1 - porcentagem / 100);
  return novoPreco.toFixed(2);
}
function calcularPrecoComDescontoInput() {
  const preco = Number(document.getElementById('preco5').value);
}