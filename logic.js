const validateCPF = (rawCpf) => {
  // 1. Limpeza e Validação de Formato Básico
  const cpf = rawCpf.replace(/\D/g, ''); // Remove tudo que não é dígito

  if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) {
    return false;
  }

  // 2. Cálculo dos Dígitos Verificadores
  const digits = cpf.split('').map(Number);
  
  const calculateDigit = (slice, factor) => {
    const sum = slice.reduce((acc, curr) => acc + curr * factor--, 0);
    const result = (sum * 10) % 11;
    return result === 10 ? 0 : result;
  };

  const firstDigit = calculateDigit(digits.slice(0, 9), 10);
  const secondDigit = calculateDigit(digits.slice(0, 10), 11);

  // 3. Comparação Final
  return firstDigit === digits[9] && secondDigit === digits[10];
};

module.exports = { validateCPF };