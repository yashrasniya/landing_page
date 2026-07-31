import React, { useState, useEffect } from 'react';
import { clientToken } from '../axios';
import Navbar from '../comonant/navbar';
import { FileBarChart2, Receipt, RefreshCw, Activity } from 'lucide-react';

export default function GSTSummaryReport() {
  const defaultEnd = new Date().toISOString().split('T')[0];
  const defaultStart = new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0];
  const [dateFrom, setDateFrom] = useState(defaultStart);
  const [dateTo, setDateTo] = useState(defaultEnd);

  const [summaryData, setSummaryData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (dateFrom && dateTo) {
      fetchSummary();
    }
  }, [dateFrom, dateTo]);

  const fetchSummary = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await clientToken.get('/gst-summary/', {
        params: { start_date: dateFrom, end_date: dateTo }
      });
      setSummaryData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch GST Summary data");
      setSummaryData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value || 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <FileBarChart2 size={32} className="text-blue-600" />
              <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                GST Summary Report
              </h1>
            </div>
            <p className="mt-2 text-gray-500 font-medium">
              Analyze your Output GST, Input GST, and Net Payable liabilities.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap gap-3">
              <div className="flex flex-col px-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Start Date</label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-gray-800 focus:outline-none"
                />
              </div>

              <div className="w-px bg-gray-200 mx-1 hidden sm:block"></div>

              <div className="flex flex-col px-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">End Date</label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-gray-800 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 font-medium">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : summaryData ? (
          <div className="space-y-6">
            
            {/* Top Level Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Output GST Card */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-bl-[100px] -z-10 opacity-50"></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Output GST</p>
                    <p className="text-xs text-gray-400 font-medium">GST Collected on Sales</p>
                  </div>
                  <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
                    <Receipt size={24} />
                  </div>
                </div>
                <h3 className="text-4xl font-extrabold text-gray-900 mb-2">
                  {formatCurrency(summaryData.output_gst)}
                </h3>
                <div className="text-sm text-gray-500 font-medium flex items-center gap-1">
                  From <span className="text-gray-800 font-bold">{formatCurrency(summaryData.total_sales_taxable)}</span> in Taxable Sales
                </div>
              </div>

              {/* Input GST Card */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-100 to-amber-50 rounded-bl-[100px] -z-10 opacity-50"></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Input GST</p>
                    <p className="text-xs text-gray-400 font-medium">GST Paid on Purchases</p>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-2xl text-amber-600">
                    <RefreshCw size={24} />
                  </div>
                </div>
                <h3 className="text-4xl font-extrabold text-gray-900 mb-2">
                  {formatCurrency(summaryData.input_gst)}
                </h3>
                <div className="text-sm text-gray-500 font-medium flex items-center gap-1">
                  From <span className="text-gray-800 font-bold">{formatCurrency(summaryData.total_purchases_taxable)}</span> in Taxable Purchases
                </div>
              </div>

              {/* Net Payable Card */}
              <div className={`p-6 rounded-3xl shadow-sm border transition-shadow relative overflow-hidden
                ${summaryData.net_gst_payable >= 0 ? 'bg-gradient-to-br from-rose-50 to-red-50 border-rose-100' : 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-100'}
              `}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className={`text-sm font-bold uppercase tracking-wider mb-1
                      ${summaryData.net_gst_payable >= 0 ? 'text-rose-600' : 'text-emerald-600'}
                    `}>Net GST {summaryData.net_gst_payable >= 0 ? 'Payable' : 'Credit'}</p>
                    <p className={`text-xs font-medium
                      ${summaryData.net_gst_payable >= 0 ? 'text-rose-400' : 'text-emerald-400'}
                    `}>Output GST - Input GST</p>
                  </div>
                  <div className={`p-3 rounded-2xl
                    ${summaryData.net_gst_payable >= 0 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}
                  `}>
                    <Activity size={24} />
                  </div>
                </div>
                <h3 className={`text-4xl font-extrabold mb-2
                  ${summaryData.net_gst_payable >= 0 ? 'text-rose-700' : 'text-emerald-700'}
                `}>
                  {formatCurrency(Math.abs(summaryData.net_gst_payable))}
                </h3>
                <div className={`text-sm font-medium
                  ${summaryData.net_gst_payable >= 0 ? 'text-rose-500' : 'text-emerald-500'}
                `}>
                  {summaryData.net_gst_payable >= 0 
                    ? "Liability to be paid to the government." 
                    : "Credit available to offset future liabilities."}
                </div>
              </div>

            </div>

            {/* Detailed Table (Optional visualization) */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mt-8">
              <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
                <h3 className="font-bold text-gray-800">GST Calculation Breakdown</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-600 w-1/2">Total Taxable Sales (A)</td>
                      <td className="px-6 py-4 font-bold text-right text-gray-900">{formatCurrency(summaryData.total_sales_taxable)}</td>
                    </tr>
                    <tr className="border-b border-gray-50 bg-emerald-50/30">
                      <td className="px-6 py-4 font-medium text-emerald-700">Total Output GST Collected (B)</td>
                      <td className="px-6 py-4 font-bold text-right text-emerald-700">{formatCurrency(summaryData.output_gst)}</td>
                    </tr>
                    <tr className="border-b border-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-600">Total Taxable Purchases (C)</td>
                      <td className="px-6 py-4 font-bold text-right text-gray-900">{formatCurrency(summaryData.total_purchases_taxable)}</td>
                    </tr>
                    <tr className="border-b border-gray-50 bg-amber-50/30">
                      <td className="px-6 py-4 font-medium text-amber-700">Total Input GST Paid (D)</td>
                      <td className="px-6 py-4 font-bold text-right text-amber-700">{formatCurrency(summaryData.input_gst)}</td>
                    </tr>
                    <tr className={`
                      ${summaryData.net_gst_payable >= 0 ? 'bg-rose-50/50' : 'bg-emerald-50/50'}
                    `}>
                      <td className={`px-6 py-4 font-bold uppercase tracking-wider text-sm
                        ${summaryData.net_gst_payable >= 0 ? 'text-rose-700' : 'text-emerald-700'}
                      `}>Net GST Payable / (Credit) = (B - D)</td>
                      <td className={`px-6 py-4 font-extrabold text-xl text-right
                        ${summaryData.net_gst_payable >= 0 ? 'text-rose-700' : 'text-emerald-700'}
                      `}>{formatCurrency(summaryData.net_gst_payable)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        ) : null}
      </main>
    </div>
  );
}
