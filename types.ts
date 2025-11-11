
export interface HistoricalDataPoint {
  year: number;
  price: number;
  performanceChange: number;
}

export interface StockAnalysis {
  companyName: string;
  ticker: string;
  overview: string;
  historicalPerformance: HistoricalDataPoint[];
  profitAndLossAnalysis: string;
  futureOutlook: string;
  recommendation: 'BUY' | 'SELL' | 'HOLD';
  recommendationReasoning: string;
  confidenceScore: number;
}
