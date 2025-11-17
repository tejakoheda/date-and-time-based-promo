import React, { useState } from "react";

/**
 * Date & Time validity example.
 * Uses input type="datetime-local" in an example promo.
 */
function DateTimeValidityPromo() {
  const [cart, setCart] = useState("");
  const [enteredCode, setEnteredCode] = useState("");
  const [msg, setMsg] = useState("");

  // Example promo with explicit start+end date-times (ISO-ish strings)
  // In real app these come from backend (ISO 8601), e.g. "2025-11-20T09:00"
  const promo = {
    code: "TIMESAVE",
    type: "percent",
    value: 100,
    active: true,
    // start and end in local datetime-local compatible format (no timezone)
    start: "2025-11-17T09:00", // promo starts at 9:00 on 20 Nov 2025 (local)
    end:   "2025-11-20T18:30", // promo ends at 18:30 on 20 Nov 2025 (local)
  };

  const applyPromo = () => {
    setMsg("");

    // 1) Check code
    if (enteredCode !== promo.code) {
      setMsg("❌ Invalid promo code");
      return;
    }

    if (!promo.active) {
      setMsg("❌ Promo not active");
      return;
    }

    // 2) Parse start/end into Date objects.
    //    Input strings like "2025-11-20T09:00" are parsed by `new Date(...)`
    //    as local time in most browsers.
    const now = new Date();
    const start = new Date(promo.start);
    const end = new Date(promo.end);

    // 3) Compare times (inclusive start, inclusive end)
    if (now < start) {
      setMsg(`❌ Promo not started. Starts at ${start.toLocaleString()}`);
      return;
    }
    if (now > end) {
      setMsg(`❌ Promo expired at ${end.toLocaleString()}`);
      return;
    }

    // 4) Optionally check cart amount (example)
    if (Number(cart) < 100) {
      setMsg("❌ Minimum cart ₹100 required for this promo");
      return;
    }

    // 5) Calculate discount and show success
    const discount = promo.type === "percent"
      ? (promo.value /  Number(cart)) *100
      : promo.value;

    setMsg(`✔️ Promo applied! You saved ₹${discount}`);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h3>🕒 Date & Time Validity Promo</h3>

      <div style={{ marginBottom: 8 }}>
        <label>Cart Amount: </label>
        <input
          type="number"
          placeholder="e.g. 250"
          value={cart}
          onChange={(e) => setCart(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>Promo Code: </label>
        <input
          placeholder="Enter code"
          value={enteredCode}
          onChange={(e) => setEnteredCode(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <small>
          Promo <strong>{promo.code}</strong> valid from{" "}
          {new Date(promo.start).toLocaleString()} to{" "}
          {new Date(promo.end).toLocaleString()}
        </small>
      </div>

      <button onClick={applyPromo}>Apply Promo</button>

      <div style={{ marginTop: 12 }}>{msg}</div>
    </div>
  );
}

export default DateTimeValidityPromo;
