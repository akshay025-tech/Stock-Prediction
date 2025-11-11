
import React from 'react';

interface Company {
  name: string;
  ticker: string;
}

interface CompanySelectorProps {
  companies: Company[];
  onSelect: (companyName: string) => void;
  isLoading: boolean;
  selectedValue: string;
}

export const CompanySelector: React.FC<CompanySelectorProps> = ({ companies, onSelect, isLoading, selectedValue }) => {
  return (
    <div className="relative">
      <select
        value={selectedValue}
        onChange={(e) => onSelect(e.target.value)}
        disabled={isLoading}
        className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <option value="">-- Select a Company --</option>
        {companies.map((company) => (
          <option key={company.ticker} value={company.name}>
            {company.name} ({company.ticker})
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
      </div>
    </div>
  );
};
