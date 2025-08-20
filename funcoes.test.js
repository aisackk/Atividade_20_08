const {
  ehPar,
  temMaisDeCincoLetras,
  verificarIdade,
  somar,
  nomeComecaComA,
  campoVazio,
  senhaValida,
  tipoNumero,
  multiplicar,
  emailValido,
  podeVotar,
  estaMaiusculo,
  passou,
  entreDezEVinte,
  nomeNaLista
} = require('./funcoes');

test('ehPar - deve retornar true para número par', () => {
  expect(ehPar(4)).toBe(true);
});

test('ehPar - deve retornar false para número ímpar', () => {
  expect(ehPar(5)).toBe(false);
});

test('temMaisDeCincoLetras - deve retornar true se palavra tem mais de 5 letras', () => {
  expect(temMaisDeCincoLetras('javascript')).toBe(true);
});

test('temMaisDeCincoLetras - deve retornar false se palavra tem 5 letras ou menos', () => {
  expect(temMaisDeCincoLetras('casa')).toBe(false);
});

test('verificarIdade - deve retornar "maior de idade" se idade >= 18', () => {
  expect(verificarIdade(20)).toBe("maior de idade");
});

test('verificarIdade - deve retornar "menor de idade" se idade < 18', () => {
  expect(verificarIdade(15)).toBe("menor de idade");
});

test('somar - deve retornar a soma de dois números', () => {
  expect(somar(3, 5)).toBe(8);
});

test('nomeComecaComA - deve retornar true se o nome começa com A ou a', () => {
  expect(nomeComecaComA('ana')).toBe(true);
  expect(nomeComecaComA('André')).toBe(true);
});

test('nomeComecaComA - deve retornar false se o nome não começa com A', () => {
  expect(nomeComecaComA('Bruno')).toBe(false);
});

test('campoVazio - deve retornar true se a string for vazia', () => {
  expect(campoVazio("")).toBe(true);
});

test('campoVazio - deve retornar false se a string tiver conteúdo', () => {
  expect(campoVazio("texto")).toBe(false);
});

test('senhaValida - deve retornar true se a senha tiver 6 ou mais caracteres', () => {
  expect(senhaValida("123456")).toBe(true);
});

test('senhaValida - deve retornar false se a senha tiver menos de 6 caracteres', () => {
  expect(senhaValida("123")).toBe(false);
});

test('tipoNumero - deve retornar "positivo" para números positivos', () => {
  expect(tipoNumero(5)).toBe("positivo");
});

test('tipoNumero - deve retornar "negativo" para números negativos', () => {
  expect(tipoNumero(-3)).toBe("negativo");
});

test('tipoNumero - deve retornar "zero" para o número 0', () => {
  expect(tipoNumero(0)).toBe("zero");
});

test('multiplicar - deve retornar o produto dos dois números', () => {
  expect(multiplicar(4, 5)).toBe(20);
});

test('emailValido - deve retornar true se o email contém @', () => {
  expect(emailValido("teste@email.com")).toBe(true);
});

test('emailValido - deve retornar false se o email não contém @', () => {
  expect(emailValido("testeemail.com")).toBe(false);
});

test('podeVotar - deve retornar true se a idade for >= 16', () => {
  expect(podeVotar(16)).toBe(true);
  expect(podeVotar(18)).toBe(true);
});

test('podeVotar - deve retornar false se a idade for < 16', () => {
  expect(podeVotar(15)).toBe(false);
});

test('estaMaiusculo - deve retornar true se a palavra estiver toda em maiúsculo', () => {
  expect(estaMaiusculo("TESTE")).toBe(true);
});

test('estaMaiusculo - deve retornar false se a palavra não estiver toda em maiúsculo', () => {
  expect(estaMaiusculo("Teste")).toBe(false);
});

test('passou - deve retornar true se a nota for >= 7', () => {
  expect(passou(7)).toBe(true);
  expect(passou(9)).toBe(true);
});

test('passou - deve retornar false se a nota for < 7', () => {
  expect(passou(6)).toBe(false);
});

test('entreDezEVinte - deve retornar true se o número estiver entre 10 e 20', () => {
  expect(entreDezEVinte(10)).toBe(true);
  expect(entreDezEVinte(15)).toBe(true);
  expect(entreDezEVinte(20)).toBe(true);
});

test('entreDezEVinte - deve retornar false se o número estiver fora do intervalo', () => {
  expect(entreDezEVinte(9)).toBe(false);
  expect(entreDezEVinte(21)).toBe(false);
});

test('nomeNaLista - deve retornar true se o nome estiver na lista', () => {
  expect(nomeNaLista("João")).toBe(true);
  expect(nomeNaLista("Maria")).toBe(true);
});

test('nomeNaLista - deve retornar false se o nome não estiver na lista', () => {
  expect(nomeNaLista("Carlos")).toBe(false);
});
