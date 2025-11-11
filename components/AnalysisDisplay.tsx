
import React from 'react';
import type { StockAnalysis } from '../types';
import { PerformanceChart } from './PerformanceChart';
import { ArrowDownIcon, ArrowUpIcon, InfoIcon, ScaleIcon } from './Icons';

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-gray-800/50 border border-gray-700 rounded-lg p-6 shadow-lg ${className}`}>
    {children}
  </div>
);

const CardTitle: React.FC<{ children: React.ReactNode, icon?: React.ReactNode }> = ({ children, icon }) => (
    <h3 className="text-xl font-semibold text-gray-200 mb-4 flex items-center">
        {icon && <span className="mr-3 text-blue-400">{icon}</span>}
        {children}
    </h3>
);


const RecommendationCard: React.FC<{ analysis: StockAnalysis }> = ({ analysis }) => {
    const { recommendation, confidenceScore, recommendationReasoning } = analysis;
    
    const recommendationStyles = {
        BUY: {
            bg: 'bg-emerald-900/50 border-emerald-700',
            text: 'text-emerald-400',
            icon: <ArrowUpIcon className="w-8 h-8" />
        },
        SELL: {
            bg: 'bg-red-900/50 border-red-700',
            text: 'text-red-400',
            icon: <ArrowDownIcon className="w-8 h-8" />
        },
        HOLD: {
            bg: 'bg-gray-700/50 border-gray-500',
            text: 'text-gray-300',
            icon: <ScaleIcon className="w-8 h-8" />
        },
    };

    const styles = recommendationStyles[recommendation] || recommendationStyles.HOLD;

    return (
        <Card className={`flex flex-col h-full ${styles.bg}`}>
            <CardTitle icon={<ScaleIcon />}>Recommendation</CardTitle>
            <div className="flex-grow flex flex-col items-center justify-center text-center">
                <div className={`mb-4 ${styles.text}`}>{styles.icon}</div>
                <p className={`text-4xl font-bold mb-2 ${styles.text}`}>{recommendation}</p>
                <div className="w-full bg-gray-700 rounded-full h-2.5 my-2">
                    <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${confidenceScore * 100}%` }}></div>
                </div>
                <p className="text-sm text-gray-400">Confidence: {(confidenceScore * 100).toFixed(0)}%</p>
            </div>
            <div className="mt-6">
                <p className="text-gray-300 text-sm">{recommendationReasoning}</p>
            </div>
        </Card>
    );
}

export const AnalysisDisplay: React.FC<{ analysis: StockAnalysis }> = ({ analysis }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
      <Card className="lg:col-span-2">
        <h2 className="text-3xl font-bold text-white">{analysis.companyName}</h2>
        <p className="text-lg text-gray-400 mb-4">{analysis.ticker}</p>
        <p className="text-gray-300 leading-relaxed">{analysis.overview}</p>
      </Card>

      <div className="lg:col-span-1">
        <RecommendationCard analysis={analysis} />
      </div>

      <Card className="lg:col-span-3">
        <CardTitle>Historical Performance (Simulated)</CardTitle>
        <div style={{ width: '100%', height: 300 }}>
             <PerformanceChart data={analysis.historicalPerformance} />
        </div>
      </Card>

      <Card className="lg:col-span-3 xl:col-span-1">
         <CardTitle icon={<InfoIcon />}>Profit & Loss Analysis</CardTitle>
         <p className="text-gray-300 text-sm leading-relaxed">{analysis.profitAndLossAnalysis}</p>
      </Card>
      
      <Card className="lg:col-span-3 xl:col-span-2">
        <CardTitle icon={<ArrowUpIcon />}>Future Outlook & Prediction</CardTitle>
        <p className="text-gray-300 text-sm leading-relaxed">{analysis.futureOutlook}</p>
      </Card>
    </div>
  );
};
