# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite.

## Features
- Inputs for loan amount, annual interest rate and tenure in months
- Input validation for empty, negative and out-of-range values
- Calculates monthly EMI, total interest and total payment
- Handles a 0% interest rate
- Reset button and responsive layout

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS recommended).
2. Extract this project and open the folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

The production files will be generated in the `dist` folder.

## EMI formula

For a monthly interest rate greater than zero:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

- `P` = principal loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = tenure in months

For a 0% interest rate, EMI is `P / n`.

## Notes
This calculator provides an estimate for a fixed-rate loan. Actual lender payments may differ due to fees, insurance, taxes, rate changes or rounding.
