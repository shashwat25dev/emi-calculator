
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

type FieldErrors = {
  principal?: string;
  annualRate?: string;
  tenureYears?: string;
};

function EMICalculator() {
  // Input states (strings allow us to detect empty fields)
  const [principal, setPrincipal] = useState("500000");
  const [annualRate, setAnnualRate] = useState("8.5");
  const [tenureYears, setTenureYears] = useState("5");

  // Validation errors
  const [errors, setErrors] = useState<FieldErrors>({});

  // Result states
  const [emi, setEmi] = useState<number | null>(null);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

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

  // Validate inputs
  const validateInputs = (): boolean => {
    const newErrors: FieldErrors = {};

    if (principal.trim() === "") {
      newErrors.principal = "Loan amount is required";
    } else if (!Number.isFinite(Number(principal))) {
      newErrors.principal = "Enter a valid loan amount";
    } else if (Number(principal) <= 0) {
      newErrors.principal = "Loan amount must be greater than 0";
    }

    if (annualRate.trim() === "") {
      newErrors.annualRate = "Interest rate is required";
    } else if (!Number.isFinite(Number(annualRate))) {
      newErrors.annualRate = "Enter a valid interest rate";
    } else if (Number(annualRate) < 0) {
      newErrors.annualRate = "Interest rate cannot be negative";
    }

    if (tenureYears.trim() === "") {
      newErrors.tenureYears = "Loan tenure is required";
    } else if (!Number.isFinite(Number(tenureYears))) {
      newErrors.tenureYears = "Enter a valid tenure";
    } else if (Number(tenureYears) <= 0) {
      newErrors.tenureYears = "Tenure must be greater than 0";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Calculate EMI
  const handleCalculate = () => {
    if (!validateInputs()) {
      return;
    }

    const p = Number(principal);
    const rate = Number(annualRate);
    const years = Number(tenureYears);

    const result = calculateEMI(p, rate, years);

    const totalMonths = years * 12;
    const payment = result * totalMonths;
    const interest = payment - p;

    setEmi(result);
    setTotalInterest(interest);
    setTotalPayment(payment);

    setChartData([
      { name: "Principal", amount: p },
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

        {/* INPUT SECTION */}
        <div className="input-section">
          <h2>Loan Details</h2>

          <div className="input-group">
            <label htmlFor="principal">Loan Amount (₹)</label>
            <input
              id="principal"
              type="number"
              min="0.01"
              value={principal}
              aria-invalid={!!errors.principal}
              onChange={(e) => {
                setPrincipal(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  principal: undefined,
                }));
              }}
            />
            {errors.principal && (
              <p className="error-message" role="alert">
                {errors.principal}
              </p>
            )}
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
              aria-invalid={!!errors.annualRate}
              onChange={(e) => {
                setAnnualRate(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  annualRate: undefined,
                }));
              }}
            />
            {errors.annualRate && (
              <p className="error-message" role="alert">
                {errors.annualRate}
              </p>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="tenure">Loan Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              min="0.01"
              step="any"
              value={tenureYears}
              aria-invalid={!!errors.tenureYears}
              onChange={(e) => {
                setTenureYears(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  tenureYears: undefined,
                }));
              }}
            />
            {errors.tenureYears && (
              <p className="error-message" role="alert">
                {errors.tenureYears}
              </p>
            )}
          </div>

          <button
            className="calculate-btn"
            onClick={handleCalculate}
          >
            Calculate EMI
          </button>
        </div>

        {/* RESULT SECTION */}
        <div className="result-section">
          {emi !== null ? (
            <>
              <div className="result">
                <p>Monthly EMI</p>
                <h2>{formatCurrency(emi)}</h2>
              </div>

              <div className="summary">
                <div className="summary-card">
                  <p>Principal Amount</p>
                  <h3>{formatCurrency(Number(principal))}</h3>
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

              <div className="chart-container">
                <h2>Principal vs Interest</h2>

                <div className="chart">
                  <ResponsiveContainer width="100%" height="100%">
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
