/**
 * Formats a numeric value into Brazilian Real (BRL) currency string.
 * Example: 39.9 -> "R$ 39,90"
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};
