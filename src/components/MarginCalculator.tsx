"use client";

import { useMemo, useState } from "react";

type InputMode = "cost-price" | "revenue-cost";

function round(value: number) {
  return Number.isFinite(value) ? Number(value.toFixed(2)) : 0;
}

export function MarginCalculator() {
  const [mode, setMode] = useState<InputMode>("cost-price");
  const [cost, setCost] = useState("50");
  const [price, setPrice] = useState("80");
  const [revenue, setRevenue] = useState("1000");
  const [revenueCost, setRevenueCost] = useState("650");

  const result = useMemo(() => {
    if (mode === "cost-price") {
      const costValue = Number(cost);
      const priceValue = Number(price);

      if (priceValue <= 0 || costValue < 0) {
        return null;
      }

      const profit = priceValue - costValue;
      const margin = (profit / priceValue) * 100;
      const markup = costValue === 0 ? 0 : (profit / costValue) * 100;

      return {
        revenue: priceValue,
        cost: costValue,
        profit,
        margin,
        markup,
      };
    }

    const revenueValue = Number(revenue);
    const costValue = Number(revenueCost);

    if (revenueValue <= 0 || costValue < 0) {
      return null;
    }

    const profit = revenueValue - costValue;
    const margin = (profit / revenueValue) * 100;
    const markup = costValue === 0 ? 0 : (profit / costValue) * 100;

    return {
      revenue: revenueValue,
      cost: costValue,
      profit,
      margin,
      markup,
    };
  }, [cost, mode, price, revenue, revenueCost]);

  return (
    <section className="card calculator-card" aria-labelledby="calculator-heading">
      <div className="section-heading">
        <p className="eyebrow">Free online tool</p>
        <h2 id="calculator-heading">Calculate margin, markup, and profit instantly</h2>
        <p>
          Switch between product pricing and total revenue mode. Results update as you type.
        </p>
      </div>

      <div className="toggle-group" role="tablist" aria-label="Calculation mode">
        <button
          type="button"
          className={mode === "cost-price" ? "toggle active" : "toggle"}
          onClick={() => setMode("cost-price")}
          aria-pressed={mode === "cost-price"}
        >
          Cost + Price
        </button>
        <button
          type="button"
          className={mode === "revenue-cost" ? "toggle active" : "toggle"}
          onClick={() => setMode("revenue-cost")}
          aria-pressed={mode === "revenue-cost"}
        >
          Revenue + Cost
        </button>
      </div>

      <div className="calculator-grid">
        <form className="input-panel" onSubmit={(event) => event.preventDefault()}>
          {mode === "cost-price" ? (
            <>
              <label>
                Cost
                <input type="number" min="0" step="0.01" value={cost} onChange={(e) => setCost(e.target.value)} />
              </label>
              <label>
                Selling price
                <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
              </label>
            </>
          ) : (
            <>
              <label>
                Revenue
                <input type="number" min="0" step="0.01" value={revenue} onChange={(e) => setRevenue(e.target.value)} />
              </label>
              <label>
                Cost
                <input type="number" min="0" step="0.01" value={revenueCost} onChange={(e) => setRevenueCost(e.target.value)} />
              </label>
            </>
          )}
        </form>

        <div className="results-panel" aria-live="polite">
          {result ? (
            <div className="stats-grid">
              <div className="stat">
                <span>Profit</span>
                <strong>${round(result.profit)}</strong>
              </div>
              <div className="stat">
                <span>Margin</span>
                <strong>{round(result.margin)}%</strong>
              </div>
              <div className="stat">
                <span>Markup</span>
                <strong>{round(result.markup)}%</strong>
              </div>
              <div className="stat">
                <span>Revenue / Price</span>
                <strong>${round(result.revenue)}</strong>
              </div>
              <div className="stat">
                <span>Cost</span>
                <strong>${round(result.cost)}</strong>
              </div>
            </div>
          ) : (
            <p className="error-text">Enter valid positive values to calculate margin.</p>
          )}
        </div>
      </div>
    </section>
  );
}
