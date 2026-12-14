import React, { useState } from "react";
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function App() {
  const [amount, setAmount] = useState("100000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("12");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function calculateEMI(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    const principal = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);

    if (!amount.trim() || !rate.trim() || !tenure.trim()) {
      setError("Please fill in all three fields.");
      return;
    }
    if (!Number.isFinite(principal) || principal <= 0) {
      setError("Loan amount must be greater than zero.");
      return;
    }
    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      setError("Interest rate must be between 0% and 100%.");
      return;
    }
    if (!Number.isInteger(months) || months < 1 || months > 600) {
      setError("Tenure must be a whole number between 1 and 600 months.");
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    setResult({
      emi,
      totalInterest: totalPayment - principal,
      totalPayment,
    });
  }

  function resetCalculator() {
    setAmount("");
    setRate("");
    setTenure("");
    setResult(null);
    setError("");
  }

  return (
    <main className="page">
      <section className="calculator">
        <div className="intro">
          <div className="eyebrow">SMART MONEY TOOL</div>
          <h1>Loan EMI Calculator</h1>
          <p>Estimate your monthly payment and understand the total cost of your loan.</p>
        </div>

        <form onSubmit={calculateEMI} noValidate>
          <div className="field">
            <label htmlFor="amount">Loan amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              step="any"
              placeholder="e.g. 100000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate (%)</label>
            <input
              id="rate"
              type="number"
              min="0"
              max="100"
              step="any"
              placeholder="e.g. 10"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan tenure (months)</label>
            <input
              id="tenure"
              type="number"
              min="1"
              max="600"
              step="1"
              placeholder="e.g. 12"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
            />
            <small>Enter a whole number from 1 to 600.</small>
          </div>

          {error && <p className="error" role="alert">{error}</p>}

          <div className="actions">
            <button className="primary" type="submit">Calculate EMI</button>
            <button className="secondary" type="button" onClick={resetCalculator}>Reset</button>
          </div>
        </form>

        {result && (
          <section className="results" aria-live="polite">
            <div className="result-heading">
              <span>YOUR ESTIMATE</span>
              <span className="status">Calculated</span>
            </div>
            <div className="emi-card">
              <p>Monthly EMI</p>
              <strong>{currency.format(result.emi)}</strong>
            </div>
            <div className="result-row">
              <span>Total interest</span>
              <strong>{currency.format(result.totalInterest)}</strong>
            </div>
            <div className="result-row">
              <span>Total payment</span>
              <strong>{currency.format(result.totalPayment)}</strong>
            </div>
            <p className="disclaimer">
              This is an estimate for a fixed-rate loan. Actual payments may vary
              based on lender terms, fees and rounding.
            </p>
          </section>
        )}
      </section>
      <footer>Built with React · Loan calculations are estimates</footer>
    </main>
  );
}

export default App;
