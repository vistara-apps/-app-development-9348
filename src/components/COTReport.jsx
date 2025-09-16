import React from 'react';
import { useData } from '../contexts/DataContext';
import { FileText, TrendingUp, TrendingDown } from 'lucide-react';

const COTReport = () => {
  const { cotReports } = useData();
  const latestReport = cotReports[0]; // Get the most recent report

  if (!latestReport) {
    return (
      <div className="bg-surface rounded-lg border border-gray-700 p-4">
        <div className="flex items-center space-x-2 mb-3">
          <FileText size={18} className="text-accent" />
          <h3 className="text-lg font-semibold text-text-primary">COT Report</h3>
        </div>
        <p className="text-text-secondary text-sm">
          No COT reports available
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg border border-gray-700 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <FileText size={18} className="text-accent" />
          <h3 className="text-lg font-semibold text-text-primary">COT Report</h3>
        </div>
        <span className="text-xs text-text-secondary">
          {latestReport.reportDate}
        </span>
      </div>

      <div className="space-y-3">
        <div className="bg-bg rounded-md p-3">
          <h4 className="text-sm font-medium text-text-primary mb-2">
            {latestReport.assetSymbol} Summary
          </h4>
          <p className="text-xs text-text-secondary mb-3">
            {latestReport.simplifiedSummary}
          </p>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <TrendingUp size={14} className="text-success" />
                <span className="text-xs font-medium text-text-primary">
                  Long
                </span>
              </div>
              <div className="text-lg font-bold text-success">
                {latestReport.reportData.long}%
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <TrendingDown size={14} className="text-danger" />
                <span className="text-xs font-medium text-text-primary">
                  Short
                </span>
              </div>
              <div className="text-lg font-bold text-danger">
                {latestReport.reportData.short}%
              </div>
            </div>
          </div>
        </div>

        <button className="w-full bg-accent bg-opacity-10 text-accent text-sm font-medium py-2 px-3 rounded-md hover:bg-accent hover:bg-opacity-20 transition-colors">
          View Full Report
        </button>
      </div>
    </div>
  );
};

export default COTReport;