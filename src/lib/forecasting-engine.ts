import trendsData from '../data/processed/temporal-trends.json';

export interface ForecastResult {
  category: string;
  subCategory: string;
  currentCount: number;
  projectedNextMonth: number;
  projectedNextYear: number;
  growthMoM: number; // percentage
  growthYoY: number; // percentage
  trendDirection: 'UP' | 'DOWN' | 'STABLE';
  explanation: string;
}

export function generateForecasting(): ForecastResult[] {
  // We only look at major high-volume/high-severity categories for forecasting to reduce noise
  const targetCategories = ['RAPE', 'ATTEMPT TO MURDER', 'ROBBERY', 'DACOITY', 'KIDNAPPING AND ABDUCTION'];
  
  const forecasts: ForecastResult[] = [];

  trendsData.forEach((row: any) => {
    // Only process if the current month has data, to avoid divide by zero or stale data
    if (row.currentMonth > 0 || row.prevMonth > 0) {
      const growthMoM = row.prevMonth > 0 ? ((row.currentMonth - row.prevMonth) / row.prevMonth) * 100 : 0;
      const growthYoY = row.prevYearMonth > 0 ? ((row.currentMonth - row.prevYearMonth) / row.prevYearMonth) * 100 : 0;
      
      // Simple extrapolation
      const projectedNextMonth = Math.round(row.currentMonth * (1 + (growthMoM / 100)));
      const projectedNextYear = Math.round(row.currentMonth * (1 + (growthYoY / 100)));

      let trendDirection: 'UP' | 'DOWN' | 'STABLE' = 'STABLE';
      if (growthMoM > 5 && growthYoY > 5) trendDirection = 'UP';
      else if (growthMoM < -5 && growthYoY < -5) trendDirection = 'DOWN';

      let explanation = `Trend is stable with minor fluctuations.`;
      if (trendDirection === 'UP') {
        explanation = `Forecast indicates an upward trajectory. Month-over-month growth is ${growthMoM.toFixed(1)}% and Year-over-year is ${growthYoY.toFixed(1)}%.`;
      } else if (trendDirection === 'DOWN') {
        explanation = `Forecast indicates a downward trajectory. Crime volume has decreased by ${Math.abs(growthMoM).toFixed(1)}% since last month.`;
      }

      // Filter only significant ones to keep the dashboard clean
      if (targetCategories.some(cat => row.majorHead.includes(cat)) || row.currentMonth > 50) {
        forecasts.push({
          category: row.majorHead,
          subCategory: row.minorHead,
          currentCount: row.currentMonth,
          projectedNextMonth: Math.max(0, projectedNextMonth),
          projectedNextYear: Math.max(0, projectedNextYear),
          growthMoM,
          growthYoY,
          trendDirection,
          explanation
        });
      }
    }
  });

  return forecasts.sort((a, b) => b.growthMoM - a.growthMoM); // Sort by highest growth
}
