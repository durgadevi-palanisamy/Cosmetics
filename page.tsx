"use client";

import { useEffect, useState } from "react";

export default function CheckoutPage() {
  const [quantity, setQuantity] = useState(1);
  const [payment, setPayment] = useState("card");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("velora-cart");
    if (saved) {
      try { setQuantity(Math.max(1, JSON.parse(saved).quantity || 1)); } catch {}
    }
  }, []);

  const placeOrder = (event: React.FormEvent) => {
    event.preventDefault();
    setProcessing(true);
    window.setTimeout(() => {
      const order = `VEL-${Math.floor(100000 + Math.random() * 900000)}`;
      window.localStorage.setItem("velora-order", JSON.stringify({ order, quantity, total: quantity * 3800, payment }));
      window.localStorage.removeItem("velora-cart");
      window.location.href = "/order-confirmation";
    }, 900);
  };

  return (
    <main className="checkoutPage">
      <header className="simpleNav"><a className="wordmark" href="/">VELORA</a><span>Secure demo checkout</span><a href="/">Continue shopping</a></header>
      <div className="checkoutNotice">DEMO PAYMENT ONLY — NO MONEY WILL BE CHARGED</div>
      <form className="checkoutLayout" onSubmit={placeOrder}>
        <div className="checkoutMain">
          <p className="eyebrow dark">CHECKOUT</p>
          <h1>Complete your <em>order.</em></h1>
          <section className="checkoutBlock">
            <div className="stepTitle"><span>01</span><div><h2>Contact</h2><p>Your receipt and delivery updates will be sent here.</p></div></div>
            <div className="fieldGrid">
              <label className="full">Email address<input required type="email" autoComplete="email" placeholder="you@example.com" /></label>
              <label className="full">Mobile number<input required type="tel" autoComplete="tel" placeholder="+91 98765 43210" /></label>
            </div>
          </section>
          <section className="checkoutBlock">
            <div className="stepTitle"><span>02</span><div><h2>Delivery address</h2><p>Where should we send your Velora order?</p></div></div>
            <div className="fieldGrid">
              <label>First name<input required autoComplete="given-name" /></label>
              <label>Last name<input required autoComplete="family-name" /></label>
              <label className="full">Address<input required autoComplete="street-address" /></label>
              <label>City<input required autoComplete="address-level2" /></label>
              <label>State<select required defaultValue=""><option value="" disabled>Select state</option><option>Karnataka</option><option>Maharashtra</option><option>Delhi</option><option>Tamil Nadu</option><option>West Bengal</option><option>Other</option></select></label>
              <label>PIN code<input required inputMode="numeric" maxLength={6} autoComplete="postal-code" /></label>
              <label>Country<select defaultValue="India"><option>India</option></select></label>
            </div>
          </section>
          <section className="checkoutBlock">
            <div className="stepTitle"><span>03</span><div><h2>Demo payment</h2><p>Choose a method and use any validly formatted demo details.</p></div></div>
            <div className="paymentTabs">
              <button type="button" className={payment === "card" ? "active" : ""} onClick={() => setPayment("card")}>Card</button>
              <button type="button" className={payment === "upi" ? "active" : ""} onClick={() => setPayment("upi")}>UPI</button>
              <button type="button" className={payment === "cod" ? "active" : ""} onClick={() => setPayment("cod")}>Cash on delivery</button>
            </div>
            {payment === "card" && <div className="fieldGrid paymentFields"><label className="full">Demo card number<input required inputMode="numeric" placeholder="4242 4242 4242 4242" /></label><label>Expiry<input required placeholder="MM / YY" /></label><label>CVV<input required inputMode="numeric" maxLength={3} placeholder="123" /></label><label className="full">Name on card<input required /></label></div>}
            {payment === "upi" && <div className="fieldGrid paymentFields"><label className="full">Demo UPI ID<input required placeholder="name@bank" /></label></div>}
            {payment === "cod" && <p className="codMessage">Pay ₹{quantity * 3800} when your order arrives. A confirmation call may be required.</p>}
          </section>
        </div>
        <aside className="orderSummary">
          <p className="eyebrow dark">YOUR ORDER</p>
          <div className="summaryProduct"><span className="summaryThumb" /><div><b>Satin Veil Lipstick</b><small>Rouge Privé · Satin</small><div className="quantity"><button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button type="button" onClick={() => setQuantity(quantity + 1)}>+</button></div></div><b>₹{quantity * 3800}</b></div>
          <label className="promo">Promo code<div><input placeholder="VELORA10" /><button type="button">Apply</button></div></label>
          <div className="totals"><p><span>Subtotal</span><b>₹{quantity * 3800}</b></p><p><span>Delivery</span><b>Complimentary</b></p><p className="grand"><span>Total</span><b>₹{quantity * 3800}</b></p></div>
          <button className="primaryButton darkButton" type="submit" disabled={processing}>{processing ? "Creating demo order…" : "Place demo order"}</button>
          <small className="demoSafe">This demonstration does not process or store a real payment.</small>
        </aside>
      </form>
    </main>
  );
}
