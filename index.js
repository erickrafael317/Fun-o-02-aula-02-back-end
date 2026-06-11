//Exercicio 01
//Função que recebe uma string e retorna uma string

function gerarMensagem(nome) {
  return 'Olá ' + nome + '!Bem vindo ao curso de Node.js';
}

let mensagem = gerarMensagem('Erick');
console.log(mensagem);

//EXercicio 02
//Função que recebe os dados de um aluno e retorna um JSON do tipo Aluno
function criarAluno(nome, idade, curso, serie) {
  return {
    nomeDoAluno: nome,
    idadeDoAluno: idade,
    cursoDoAluno: curso,
    serieDoAluno: serie,
  };
}

let aluno = criarAluno('Erick', 16, 'TDS', '2 Ano');
console.log(aluno);
