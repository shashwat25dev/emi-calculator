
import { useState } from "react";
import { calculateEMI } from "../utils/Calculation";

import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./emi.css";

function EMICalculator() {
  // Input states
  const [principal, setPrincipal] = useState<number>(500000);
  const [annualRate, setAnnualRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(5);

  // Result states
  const [emi, setEmi] = useState<number | null>(null);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);

  const [chartData, setChartData] = useState([
    { name: "Principal", amount: 0 },
    { name: "Interest", amount: 0 },
  ]);

  // Currency formatter
  const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    })}`;
  };

  // Calculate EMI
  const handleCalculate = () => {
    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(tenureYears) ||
      principal <= 0 ||
      annualRate < 0 ||
      tenureYears <= 0
    ) {
      alert("Please enter valid loan details");
      return;
    }

    const result = calculateEMI(
      principal,
      annualRate,
      tenureYears
    );

    const totalMonths = tenureYears * 12;
    const payment = result * totalMonths;
    const interest = payment - principal;

    setEmi(result);
    setTotalInterest(interest);
    setTotalPayment(payment);

    setChartData([
      { name: "Principal", amount: principal },
      { name: "Interest", amount: interest },
    ]);
  };

  return (
    <div className="calculator">
      <h1>EMI Calculator</h1>

      <p className="calculator-subtitle">
        Calculate your monthly loan payments with ease.
      </p>

      <div className="calculator-layout">

        {/* LEFT SECTION - INPUTS */}
        <div className="input-section">
          <h2>Loan Details</h2>

          <div className="input-group">
            <label htmlFor="principal">Loan Amount (₹)</label>
            <input
              id="principal"
              type="number"
              min="1"
              value={principal}
              onChange={(e) =>
                setPrincipal(Number(e.target.value))
              }
            />
          </div>

          <div className="input-group">
            <label htmlFor="interest">
              Annual Interest Rate (%)
            </label>
            <input
              id="interest"
              type="number"
              min="0"
              step="0.1"
              value={annualRate}
              onChange={(e) =>
                setAnnualRate(Number(e.target.value))
              }
            />
          </div>

          <div className="input-group">
            <label htmlFor="tenure">Loan Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              min="1"
              value={tenureYears}
              onChange={(e) =>
                setTenureYears(Number(e.target.value))
              }
            />
          </div>

          <button
            className="calculate-btn"
            onClick={handleCalculate}
          >
            Calculate EMI
          </button>
        </div>

        {/* RIGHT SECTION - RESULTS */}
        <div className="result-section">
          {emi !== null ? (
            <>
              {/* Monthly EMI */}
              <div className="result">
                <p>Monthly EMI</p>
                <h2>{formatCurrency(emi)}</h2>
              </div>

              {/* Financial Summary */}
              <div className="summary">
                <div className="summary-card">
                  <p>Principal Amount</p>
                  <h3>{formatCurrency(principal)}</h3>
                </div>

                <div className="summary-card">
                  <p>Total Interest</p>
                  <h3>{formatCurrency(totalInterest)}</h3>
                </div>

                <div className="summary-card">
                  <p>Total Payment</p>
                  <h3>{formatCurrency(totalPayment)}</h3>
                </div>
              </div>

              {/* Pie Chart */}
              <div className="chart-container">
                <h2>Principal vs Interest</h2>

                <div className="chart">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="amount"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        outerRadius="65%"
                        label={false}
                      >
                        <Cell fill="#087f6b" />
                        <Cell fill="#f4b942" />
                      </Pie>

                      <Tooltip
                        formatter={(value) =>
                          formatCurrency(Number(value))
                        }
                      />

                      <Legend
                        verticalAlign="bottom"
                        height={30}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-result">
              <h2>Your EMI Breakdown</h2>
              <p>
                Enter your loan details and click
                Calculate EMI to see your results.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EMICalculator;
