export function calculatePrice(distanceUnits){
  const base = 4.0;
  const perUnit = 1.2;
  return base + distanceUnits * perUnit;
}
