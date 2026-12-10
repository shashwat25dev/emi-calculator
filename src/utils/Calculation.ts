export function calculateEMI(
  principal: number,
  annualRate: number,
  tenureYears: number
) {
  const monthlyRate = annualRate / (12 * 100);
  const totalMonths = tenureYears * 12;

  if (monthlyRate === 0) {
    return principal / totalMonths;
  }

  const emi = (principal *monthlyRate *Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);

  return emi;
}