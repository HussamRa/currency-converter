import "./App.css";
import React, { useState, useEffect } from "react";

const exchangeRates = {
  USD: 1, // دولار أمريكي
  EUR: 0.92, // يورو
  SYB: 0.14, // ليرة سورية
  GBP: 0.79, // جنيه إسترليني
  JPY: 148.5, // ين ياباني
  SAR: 3.75, // ريال سعودي
  AED: 3.67, // درهم إماراتي
  EGP: 48.5, // جنيه مصري
  TUR: 0.15, // ليرة تركية
};

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [darkMode, setDarkMode] = useState(false);

  const convert = () => {
    const fromRate = exchangeRates[fromCurrency];
    const toRate = exchangeRates[toCurrency];
    const result = (amount / fromRate) * toRate;
    return result.toFixed(2);
  };

  const getFlag = (currency) => {
    const flags = {
      USD: "🇺🇸 ",
      EUR: "🇪🇺 ",
      SYB: "🇸🇾 ",
      GBP: "🇬🇧 ",
      JPY: "🇯🇵 ",
      SAR: "🇸🇦 ",
      AED: "🇦🇪 ",
      EGP: "🇪🇬 ",
      TUR: "🇹🇷 ",
    };
    return flags[currency] || "🏳️";
  };

 useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
      setDarkMode(true);
    }
  }, []);

  // حفظ في localStorage عند التغيير
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  return (
    <div className={`container ${darkMode ? 'dark-mode' : ''}`}>
      
      <div className="card">
        <h1>Currency Converter</h1>
        <div className="amount-section">
          <h2>Amount:</h2>
          <input
            className="amount-input"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="currency-row">
          <div className="currency-box">
            <h2>From:</h2>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {Object.keys(exchangeRates).map((currency) => (
                <option key={currency} value={currency}>
                  {getFlag(currency)} {currency}
                </option>
              ))}
            </select>
          </div>

          <span className="arrow">→</span>
          <div className="currency-box">
            <h2>To:</h2>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {Object.keys(exchangeRates).map((currency) => (
                <option key={currency} value={currency}>
                  {getFlag(currency)} {currency}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="result">
          <h2>
            {amount} {fromCurrency} =
            <span className="result-value">
              {convert()} {toCurrency}
            </span>
          </h2>
        </div>
      </div>
      <button onClick={() => setDarkMode(!darkMode)} className="dark-mode-btn">
        {darkMode ? "☀️" : "🌙"}
      </button>
    </div>
  );
}

export default App;
