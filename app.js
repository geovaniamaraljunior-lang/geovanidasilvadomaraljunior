// Mensagem de boas-vindas
alert('Boas vindas ao jogo do número secreto');

// Definição do número máximo e geração do número secreto
let numeroMaximo = 5000;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);

//   Apenas para testes (remova em produção)
// console.log(numeroSecreto);

//  Variáveis de controle
let chute;
let tentativas = 1;

//  Loop principal do jogo
while (chute != numeroSecreto) {
  chute = prompt(`Escolha um número entre 1 a ${numeroMaximo}`);

  if (chute == numeroSecreto) {
    alert(`Isso aí! Você descobriu o número secreto ${numeroSecreto}`);
    break;
  } else {
    if (chute > numeroSecreto) {
      alert(`O número secreto é menor que ${chute}`);
    } else {
      alert(`O número secreto é maior que ${chute}`);
    }
    tentativas++;
  }
}

//  Mensagem final com número de tentativas
let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Isso aí! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`);
