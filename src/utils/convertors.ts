export const ConvertMetersToMph = (metersPerSecond: number): number => {
  const seconds = 3600;
  const mph = 1609.344;
  const conversion = seconds / mph;

  return metersPerSecond * conversion;
};
