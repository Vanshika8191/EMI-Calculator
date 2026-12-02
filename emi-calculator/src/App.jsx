import { useState } from "react";
import "./App.css";

function App() {
  const [loan, setLoan] = useState("");
  const [interest, setInterest] = useState("");
  const [months, setMonths] = useState("");

  const [emi, setEmi] = useState(0);
  const [totalInt, setTotalInt] = useState(0);
  const [error, setError] = useState("");

  function calculateEMI() {
    if (loan <= 0 || interest < 0 || months <= 0) {
      setError("Please enter valid values");
      return;
    }
    if (loan > 10000000) {
      setError("Loan max 1cr allowed");
      return;
    }
    setError("");

    let P = Number(loan);
    let R = Number(interest) / 12 / 100; 
    let N = Number(months);

    let monthlyEmi = 0;
    if (R === 0) {
      monthlyEmi = P / N;
    } else {
      monthlyEmi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    }

    let totalPay = monthlyEmi * N;
    let totalInterest = totalPay - P;

    setEmi(monthlyEmi.toFixed(2));
    setTotalInt(totalInterest.toFixed(2));
  }

  return (
    <div className="box">
      <h2>Loan EMI Calculator💰</h2>
      <p className="small"> Credit task</p>

      <label>Loan Amount</label>
      <input type="number" value={loan} onChange={(e) => setLoan(e.target.value)} placeholder="ex: 500000" />
      <label>Rate of Interest %</label>
      <input type="number" value={interest} onChange={(e) => setInterest(e.target.value)} placeholder="ex: 10" />
      <label>Loan Tenure (months)</label>
      <input type="number" value={months} onChange={(e) => setMonths(e.target.value)} placeholder="ex: 60" />

      {error && <p className="error-msg">{error}</p>}

      <button onClick={calculateEMI}>Calculate EMI</button>

      {emi > 0 && (
        <div className="output">
          <p>Monthly EMI: <b>Rs. {emi}</b></p>
          <p>Total Interest: <b>Rs. {totalInt}</b></p>
          <p>Total Amount: <b>Rs. {(Number(loan) + Number(totalInt)).toFixed(2)}</b></p>
        </div>
      )}
    </div>
  );
}

export default App;