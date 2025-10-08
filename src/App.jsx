import { useState, useEffect } from 'react';
import { Calculator, RotateCcw, TrendingUp, Wallet, Clock } from 'lucide-react';
import { PieChart } from './components/PieChart.jsx';

function App() {
  const [loanAmount, setLoanAmount] = useState('o');
  const [interestRate, setInterestRate] = useState('o');
  const [tenureYears, setTenureYears] = useState('0');
  const [tenureMonths, setTenureMonths] = useState('0');

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  useEffect(() => {
    calculateEMI();
  }, [loanAmount, interestRate, tenureYears, tenureMonths]);

  const calculateEMI = () => {
    const P = parseFloat(loanAmount) || 0;
    const annualRate = parseFloat(interestRate) || 0;
    const years = parseFloat(tenureYears) || 0;
    const months = parseFloat(tenureMonths) || 0;

    if (P <= 0 || annualRate <= 0 || (years === 0 && months === 0)) {
      setEmi(0);
      setTotalInterest(0);
      setTotalPayment(0);
      return;
    }

    const R = annualRate / 12 / 100;
    const N = years * 12 + months;

    const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalPaymentValue = emiValue * N;
    const totalInterestValue = totalPaymentValue - P;

    setEmi(emiValue);
    setTotalInterest(totalInterestValue);
    setTotalPayment(totalPaymentValue);
  };

  const handleReset = () => {
    setLoanAmount('0');
    setInterestRate('0');
    setTenureYears('0');
    setTenureMonths('0');
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDecimal = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-lg">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
              EMI Calculator
            </h1>
            <p className="text-slate-600 text-sm md:text-base">
              Calculate your loan EMI with precision
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            {/* Input Section */}
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-800">Loan Details</h2>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>

              <div className="space-y-6">
                {/* Loan Amount */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Loan Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">
                      ₹
                    </span>
                    <input
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(e.target.value)}
                      className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 font-medium transition-all duration-200"
                      placeholder="Enter loan amount"
                      min="0"
                    />
                  </div>
                </div>

                {/* Interest Rate */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Annual Interest Rate
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={interestRate}
                      onChange={(e) => setInterestRate(e.target.value)}
                      className="w-full pl-4 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 font-medium transition-all duration-200"
                      placeholder="Enter interest rate"
                      min="0"
                      step="0.1"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">
                      %
                    </span>
                  </div>
                </div>

                {/* Loan Tenure */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Loan Tenure
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <input
                        type="number"
                        value={tenureYears}
                        onChange={(e) => setTenureYears(e.target.value)}
                        className="w-full pl-4 pr-16 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 font-medium transition-all duration-200"
                        placeholder="0"
                        min="0"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium">
                        Years
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        value={tenureMonths}
                        onChange={(e) => setTenureMonths(e.target.value)}
                        className="w-full pl-4 pr-20 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 font-medium transition-all duration-200"
                        placeholder="0"
                        min="0"
                        max="11"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium">
                        Months
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {/* Monthly EMI - Featured Card */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl shadow-xl p-6 md:p-8 text-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-blue-100 text-sm font-medium mb-1">Monthly EMI</p>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
                      {emi > 0 ? formatDecimal(emi) : '₹0'}
                    </h3>
                  </div>
                  <div className="bg-blue-500 bg-opacity-40 p-3 rounded-xl">
                    <Wallet className="w-6 h-6" />
                  </div>
                </div>
                <div className="pt-4 border-t border-blue-500 border-opacity-30">
                  <p className="text-blue-100 text-xs">
                    This is your monthly payment amount
                  </p>
                </div>
              </div>

              {/* Other Metrics */}
              <div className="grid gap-4">
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-orange-600" />
                        <p className="text-sm font-medium text-slate-600">Total Interest</p>
                      </div>
                      <p className="text-2xl font-bold text-slate-800">
                        {totalInterest > 0 ? formatCurrency(totalInterest) : '₹0'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-green-600" />
                        <p className="text-sm font-medium text-slate-600">Total Payment</p>
                      </div>
                      <p className="text-2xl font-bold text-slate-800">
                        {totalPayment > 0 ? formatCurrency(totalPayment) : '₹0'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pie Chart */}
              {totalPayment > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-700 mb-4">Payment Breakdown</h3>
                  <PieChart
                    principal={parseFloat(loanAmount) || 0}
                    interest={totalInterest}
                  />
                </div>
              )}

              {/* Detailed Breakdown */}
              {totalPayment > 0 && (
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-700 mb-4">Amount Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Principal Amount</span>
                      <span className="text-sm font-semibold text-slate-800">
                        {formatCurrency(parseFloat(loanAmount) || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Interest Amount</span>
                      <span className="text-sm font-semibold text-orange-600">
                        {formatCurrency(totalInterest)}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-slate-200">
                      <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-blue-500 h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${((parseFloat(loanAmount) || 0) / totalPayment) * 100}%`,
                          }}
                        />
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-slate-500">
                        <span>Principal: {(((parseFloat(loanAmount) || 0) / totalPayment) * 100).toFixed(1)}%</span>
                        <span>Interest: {((totalInterest / totalPayment) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
