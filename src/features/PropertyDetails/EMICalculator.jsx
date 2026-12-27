
import { useState } from "react";
import "./EMICalculator.css";

import {
  Calculator,
  IndianRupee,
  Percent,
  CalendarDays,
} from "lucide-react";

export default function EMICalculator({ property }) {
  const [downPayment, setDownPayment] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const price = property.priceValue || 0;
  const downPaymentAmount = (price * downPayment) / 100;
  const loanAmount = price - downPaymentAmount;

  const monthlyRate = interestRate / 12 / 100;
  const months = years * 12;

  const emi =
    monthlyRate === 0
      ? loanAmount / months
      : (loanAmount *
          monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - loanAmount;

  const formatPrice = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="emi-section">
      <div className="emi-heading">
        <span className="section-eyebrow">
          PLAN YOUR OWNERSHIP
        </span>

        <h2>
          Make your dream
          <br />
          <span>home a reality.</span>
        </h2>

        <p>
          Explore estimated home loan payments and understand
          the financial commitment of owning this property.
        </p>
      </div>

      <div className="emi-layout">
        <div className="emi-controls">
          <div className="emi-property-price">
            <span>PROPERTY VALUE</span>
            <strong>{formatPrice(price)}</strong>
          </div>

          <div className="emi-control">
            <div className="emi-label">
              <span>Down Payment</span>
              <strong>{downPayment}%</strong>
            </div>

            <input
              type="range"
              min="10"
              max="90"
              step="5"
              value={downPayment}
              onChange={(event) =>
                setDownPayment(Number(event.target.value))
              }
            />

            <div className="emi-range-labels">
              <span>10%</span>
              <span>90%</span>
            </div>
          </div>

          <div className="emi-control">
            <div className="emi-label">
              <span>Interest Rate</span>
              <strong>{interestRate.toFixed(2)}%</strong>
            </div>

            <input
              type="range"
              min="6"
              max="15"
              step="0.25"
              value={interestRate}
              onChange={(event) =>
                setInterestRate(Number(event.target.value))
              }
            />

            <div className="emi-range-labels">
              <span>6%</span>
              <span>15%</span>
            </div>
          </div>

          <div className="emi-control">
            <div className="emi-label">
              <span>Loan Tenure</span>
              <strong>{years} Years</strong>
            </div>

            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={years}
              onChange={(event) =>
                setYears(Number(event.target.value))
              }
            />

            <div className="emi-range-labels">
              <span>5 Years</span>
              <span>30 Years</span>
            </div>
          </div>

          <div className="emi-loan-summary">
            <div>
              <span>Down Payment Amount</span>
              <strong>{formatPrice(downPaymentAmount)}</strong>
            </div>

            <div>
              <span>Required Loan Amount</span>
              <strong>{formatPrice(loanAmount)}</strong>
            </div>
          </div>
        </div>

        <div className="emi-result">
          <span className="emi-result-label">
            ESTIMATED MONTHLY EMI
          </span>

          <h3>{formatPrice(emi)}</h3>

          <span className="emi-result-caption">
            Per month for {years} years
          </span>

          <div className="emi-result-divider" />

          <div className="emi-result-item">
            <span>
              <IndianRupee size={16} />
              Principal Amount
            </span>
            <strong>{formatPrice(loanAmount)}</strong>
          </div>

          <div className="emi-result-item">
            <span>
              <Percent size={16} />
              Total Interest
            </span>
            <strong>{formatPrice(totalInterest)}</strong>
          </div>

          <div className="emi-result-item">
            <span>
              <CalendarDays size={16} />
              Total Repayment
            </span>
            <strong>{formatPrice(totalPayment)}</strong>
          </div>

          <div className="emi-result-note">
            <Calculator size={17} />
            <p>
              This is an indicative calculation. Actual loan
              terms and interest rates depend on the lender
              and your eligibility.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
