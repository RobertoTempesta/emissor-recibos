const units = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
const teens = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const tens = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const hundreds = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

function belowThousand(value: number): string {
  if (value < 10) return units[value];
  if (value < 20) return teens[value - 10];
  if (value === 100) return 'cem';

  const divisor = value < 100 ? 10 : 100;
  const group = (divisor === 10 ? tens : hundreds)[Math.floor(value / divisor)];
  const remainder = value % divisor;
  return remainder ? `${group} e ${belowThousand(remainder)}` : group;
}

function integerInWords(value: number): string {
  const scales = [
    { divisor: 1_000_000_000, singular: 'bilhão', plural: 'bilhões' },
    { divisor: 1_000_000, singular: 'milhão', plural: 'milhões' },
    { divisor: 1_000, singular: 'mil', plural: 'mil' },
  ];
  if (value < 1_000) return belowThousand(value);

  const scale = scales.find(({ divisor }) => value >= divisor)!;
  const group = Math.floor(value / scale.divisor);
  const remainder = value % scale.divisor;
  const prefix = group === 1 && scale.divisor === 1_000
    ? 'mil'
    : `${belowThousand(group)} ${group === 1 ? scale.singular : scale.plural}`;
  if (!remainder) return prefix;

  const conjunction = remainder < 100 || (remainder < 1_000 && remainder % 100 === 0);
  return `${prefix}${conjunction ? ' e ' : ' '}${integerInWords(remainder)}`;
}

export function amountInWords(totalCents: number): string {
  const reais = Math.floor(totalCents / 100);
  const cents = totalCents % 100;
  const parts = [];

  if (reais) {
    const currency = reais % 1_000_000 === 0 ? 'de reais' : reais === 1 ? 'real' : 'reais';
    parts.push(`${integerInWords(reais)} ${currency}`);
  }
  if (cents) parts.push(`${integerInWords(cents)} ${cents === 1 ? 'centavo' : 'centavos'}`);

  return parts.join(' e ');
}
