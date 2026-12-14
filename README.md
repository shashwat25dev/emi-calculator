# EMI Calculator

A responsive EMI (Equated Monthly Instalment) Calculator built using **React, TypeScript, and Vite**. It helps users estimate their monthly loan payments, total interest payable, and overall repayment amount based on loan details.

## Features

- **EMI Calculation:** Calculate monthly instalments based on loan amount, annual interest rate, and loan tenure.
- **Loan Summary:** View the total interest payable and total repayment amount.
- **Visual Breakdown:** Interactive pie chart showing the distribution of principal and interest.
- **Responsive Design:** Clean and user-friendly interface for different screen sizes.
- **Real-time Calculation:** Update loan details to calculate the corresponding EMI.

## Tech Stack

- **Frontend:** React.js, TypeScript
- **Build Tool:** Vite
- **Charts:** Recharts
- **Styling:** CSS
- **Package Manager:** npm

## Project Structure

```text
emi-page/
├── node_modules/
├── public/
├── src/
│   ├── components/
│   │   ├── emi.css
│   │   └── emiCalculation.tsx
│   ├── utils/
│   │   └── Calculation.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

### Configuration Files

- `package.json` – Contains project dependencies and scripts.
- `package-lock.json` – Locks dependency versions.
- `.oxlintrc.json` – Oxlint configuration.
- `tsconfig.json` – Main TypeScript configuration.
- `tsconfig.app.json` – TypeScript configuration for application code.
- `tsconfig.node.json` – TypeScript configuration for Node.js files.
- `vite.config.ts` – Vite configuration.
- `.gitignore` – Specifies files and folders Git should ignore.npm u
```

## EMI Calculation Formula

The calculator uses the standard EMI formula:

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N-1}
\]

Where:

- **P:** Principal loan amount
- **R:** Monthly interest rate (annual rate divided by 12 × 100)
- **N:** Loan tenure in months

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/shashwat25dev/emi-calculator.git
```

### 2. Navigate to the project directory

```bash
cd emi-calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to use the application.

## Future Improvements

- Add support for different loan types.
- Add an amortization schedule with monthly principal and interest breakdowns.
- Add an option to download or export loan calculations.
- Improve accessibility and user experience.

## Author

**Shashwat**

GitHub: [@shashwat25dev](https://github.com/shashwat25dev)