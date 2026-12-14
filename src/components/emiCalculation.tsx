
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

type FieldErrors = {
  principal?: string;
  annualRate?: string;
  tenureYears?: string;
};

function EMICalculator() {
  const [principal, setPrincipal] = useState("500000");
  const [annualRate, setAnnualRate] = useState("8.5");
  const [tenureYears, setTenureYears] = useState("5");

  const [errors, setErrors] = useState<FieldErrors>({});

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
    if (!validateInputs()) return;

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

  // Common input styling
  const inputClasses =
    "w-full rounded-lg border border-[#d5e0e3] bg-[#f8fafb] px-[14px] py-[13px] text-base text-[#172b3a] outline-none focus:border-[#159b83] focus:ring-[3px] focus:ring-[#159b83]/10";

  // Common card styling
  const cardClasses =
    "min-w-0 rounded-2xl border border-[#e3ebed] bg-white p-[22px] min-[769px]:p-[30px] shadow-[0_5px_20px_rgba(20,50,65,0.06)]";

  return (
    <div className="min-h-screen bg-[#f4f7f8] px-[15px] py-[25px] text-[#172b3a] min-[769px]:px-[7%] min-[769px]:py-[45px]">

      {/* Page Heading */}
      <h1 className="mb-2 text-center text-[32px] font-bold text-[#123047]">
        EMI Calculator
      </h1>

      <p className="mb-[35px] text-center text-[15px] text-[#71818a]">
        Calculate your monthly loan payments with ease.
      </p>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-[1150px] grid-cols-1 items-stretch gap-7 min-[769px]:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">

        {/* INPUT SECTION */}
        <div className={cardClasses}>

          <h2 className="mb-[25px] text-[21px] font-bold text-[#123047]">
            Loan Details
          </h2>

          {/* Loan Amount */}
          <div className="mb-[22px]">
            <label
              htmlFor="principal"
              className="mb-[9px] block text-sm font-semibold text-[#425563]"
            >
              Loan Amount (₹)
            </label>

            <input
              id="principal"
              type="number"
              min="0.01"
              value={principal}
              aria-invalid={!!errors.principal}
              className={inputClasses}
              onChange={(e) => {
                setPrincipal(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  principal: undefined,
                }));
              }}
            />

            {errors.principal && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {errors.principal}
              </p>
            )}
          </div>

          {/* Interest Rate */}
          <div className="mb-[22px]">
            <label
              htmlFor="interest"
              className="mb-[9px] block text-sm font-semibold text-[#425563]"
            >
              Annual Interest Rate (%)
            </label>

            <input
              id="interest"
              type="number"
              min="0"
              step="0.1"
              value={annualRate}
              aria-invalid={!!errors.annualRate}
              className={inputClasses}
              onChange={(e) => {
                setAnnualRate(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  annualRate: undefined,
                }));
              }}
            />

            {errors.annualRate && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {errors.annualRate}
              </p>
            )}
          </div>

          {/* Loan Tenure */}
          <div className="mb-[22px]">
            <label
              htmlFor="tenure"
              className="mb-[9px] block text-sm font-semibold text-[#425563]"
            >
              Loan Tenure (Years)
            </label>

            <input
              id="tenure"
              type="number"
              min="0.01"
              step="any"
              value={tenureYears}
              aria-invalid={!!errors.tenureYears}
              className={inputClasses}
              onChange={(e) => {
                setTenureYears(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  tenureYears: undefined,
                }));
              }}
            />

            {errors.tenureYears && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {errors.tenureYears}
              </p>
            )}
          </div>

          {/* Calculate Button */}
          <button
            onClick={handleCalculate}
            className="w-full cursor-pointer rounded-lg border-0 bg-[#087f6b] p-[14px] text-base font-semibold text-white transition-colors duration-200 hover:bg-[#066957]"
          >
            Calculate EMI
          </button>
        </div>

        {/* RESULT SECTION */}
        <div
          className={`${cardClasses} flex flex-col overflow-hidden`}
        >
          {emi !== null ? (
            <>
              {/* Monthly EMI */}
              <div className="mb-[22px] rounded-xl border border-[#d4eee5] bg-[#eaf6f2] p-[22px] text-center">
                <p className="mb-2 text-sm text-[#526b67]">
                  Monthly EMI
                </p>

                <h2 className="m-0 break-words text-[30px] font-bold text-[#087f6b]">
                  {formatCurrency(emi)}
                </h2>
              </div>

              {/* Financial Summary */}
              <div className="mb-5 grid grid-cols-2 gap-[14px] max-[420px]:grid-cols-1">

                <div className="min-w-0 rounded-[10px] border border-[#e5edef] bg-[#f6f9fa] p-[17px]">
                  <p className="mb-2 text-[13px] text-[#657782]">
                    Principal Amount
                  </p>

                  <h3 className="m-0 break-words text-lg font-bold text-[#18394b]">
                    {formatCurrency(Number(principal))}
                  </h3>
                </div>

                <div className="min-w-0 rounded-[10px] border border-[#e5edef] bg-[#f6f9fa] p-[17px]">
                  <p className="mb-2 text-[13px] text-[#657782]">
                    Total Interest
                  </p>

                  <h3 className="m-0 break-words text-lg font-bold text-[#18394b]">
                    {formatCurrency(totalInterest)}
                  </h3>
                </div>

                <div className="col-span-full min-w-0 rounded-[10px] border border-[#e5edef] bg-[#f6f9fa] p-[17px] max-[420px]:col-span-auto">
                  <p className="mb-2 text-[13px] text-[#657782]">
                    Total Payment
                  </p>

                  <h3 className="m-0 break-words text-lg font-bold text-[#18394b]">
                    {formatCurrency(totalPayment)}
                  </h3>
                </div>
              </div>

              {/* Pie Chart */}
              <div className="mt-5 w-full min-w-0 overflow-hidden">
                <h2 className="mb-[10px] text-[21px] font-bold text-[#123047]">
                  Principal vs Interest
                </h2>

                <div className="relative h-[250px] w-full min-w-0 min-[421px]:h-[280px]">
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
            /* Empty Result */
            <div className="rounded-[10px] bg-[#f8fafb] px-[15px] py-[55px] text-center text-[#71818a]">
              <h2 className="mb-3 text-[21px] font-bold text-[#123047]">
                Your EMI Breakdown
              </h2>

              <p className="leading-[1.6]">
                Enter your loan details and click Calculate EMI to see
                your results.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EMICalculator;
