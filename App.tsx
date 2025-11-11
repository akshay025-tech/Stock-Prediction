
import React, { useState } from 'react';
import { CompanySelector } from './components/CompanySelector';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { COMPANIES } from './constants';
import type { StockAnalysis } from './types';
import { fetchStockAnalysis } from './services/geminiService';

const App: React.FC = () => {
  const [selectedCompany, setSelectedCompany] = useState<string>('');
  const [analysis, setAnalysis] = useState<StockAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompanySelect = async (companyName: string) => {
    if (!companyName) {
      setSelectedCompany('');
      setAnalysis(null);
      setError(null);
      return;
    }
    setSelectedCompany(companyName);
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await fetchStockAnalysis(companyName);
      setAnalysis(result);
    } catch (err) {
      setError('Failed to fetch stock analysis. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-500 mb-2">
            Gemini Stock Predictor
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Select a company to get an AI-generated analysis of its historical performance and future outlook.
          </p>
        </header>

        <div className="max-w-md mx-auto mb-10">
          <CompanySelector
            companies={COMPANIES}
            onSelect={handleCompanySelect}
            isLoading={isLoading}
            selectedValue={selectedCompany}
          />
        </div>

        <div className="max-w-6xl mx-auto">
          {isLoading && <LoadingSpinner />}
          {error && <div className="text-center p-6 bg-red-900/50 border border-red-700 rounded-lg">{error}</div>}
          {analysis && !isLoading && <AnalysisDisplay analysis={analysis} />}
          {!analysis && !isLoading && !error && (
            <div className="text-center p-10 bg-gray-800/50 border border-gray-700 rounded-lg">
              <h2 className="text-2xl font-semibold text-gray-300">Welcome</h2>
              <p className="mt-2 text-gray-400">Please select a company from the dropdown to begin analysis.</p>
            </div>
          )}
        </div>
        
        <footer className="text-center mt-12 text-gray-500 text-xs">
            <p>Disclaimer: This tool provides AI-generated information for illustrative purposes only. It is not financial advice.</p>
            <p>All data is simulated and should not be used for actual investment decisions.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
