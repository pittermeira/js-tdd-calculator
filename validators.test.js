const { validateCPF } = require('./logic');

describe('Validação Real de CPF', () => {
  test('deve retornar true para um CPF matematicamente válido', () => {
    // Exemplo de CPF válido (gerado para teste)
    expect(validateCPF('529.982.247-25')).toBe(true);
    expect(validateCPF('52998224725')).toBe(true);
  });

  test('deve retornar false para CPFs com dígitos verificadores errados', () => {
    expect(validateCPF('529.982.247-00')).toBe(false);
  });

  test('deve retornar false para CPFs com todos os números iguais', () => {
    expect(validateCPF('111.111.111-11')).toBe(false);
  });

  test('deve retornar false para entradas com tamanho errado', () => {
    expect(validateCPF('123.456.789-0')).toBe(false);
  });
});