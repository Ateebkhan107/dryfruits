"use client";

import React, { useState } from "react";
import { X, CheckCircle, ArrowRight, ArrowLeft, ShoppingBag } from "lucide-react";
import { useStore } from "@/store/useStore";
import { formatINR } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function CheckoutFlow() {
  const { isCheckoutOpen, toggleCheckout, cart, getCartSubtotal, clearCart } = useStore();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "cod", // 'cod' | 'upi' | 'card'
  });

  const subtotal = getCartSubtotal();
  const isOpen = isCheckoutOpen;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      // Trigger order success confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#D4AF37", "#3D5442", "#2C1A11"],
      });
      setStep(3);
      clearCart();
    }
  };

  const handlePrev = () => {
    if (step === 2) setStep(1);
  };

  const handleClose = () => {
    toggleCheckout(false);
    // Reset steps after delay to avoid flash
    setTimeout(() => {
      setStep(1);
      setForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        pincode: "",
        paymentMethod: "cod",
      });
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-brand-dark/60 z-50 backdrop-blur-xs"
          />

          {/* Checkout Modal Panel */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-brand-bg w-full max-w-2xl rounded-lg border border-brand-muted/40 shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              
              {/* Left Column: Form Content */}
              <div className="flex-grow p-6 sm:p-8 md:w-3/5">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-brand-muted/20">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-brand-accent font-bold">Checkout</span>
                    <h2 className="serif-header text-xl font-bold text-brand-primary">
                      {step === 1 && "Shipping Details"}
                      {step === 2 && "Payment Method"}
                      {step === 3 && "Order Confirmed"}
                    </h2>
                  </div>
                  {step !== 3 && (
                    <button
                      onClick={handleClose}
                      className="hoverable-btn p-1.5 rounded-full hover:bg-brand-light/50 text-brand-primary/50 hover:text-brand-primary transition-colors focus:outline-none"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* Step Indicators & Progress Bar */}
                {step !== 3 && (
                  <div className="mb-6 space-y-3">
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-semibold text-brand-primary/45">
                      <span className={step === 1 ? "text-brand-secondary font-bold" : ""}>1. Sourcing Address</span>
                      <span>→</span>
                      <span className={step === 2 ? "text-brand-secondary font-bold" : ""}>2. Spiced Payment</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-1 w-full bg-brand-muted/30 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: step === 1 ? "50%" : "100%" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="h-full bg-brand-secondary rounded-full"
                      />
                    </div>
                  </div>
                )}

                {/* Form Wrapper */}
                <form onSubmit={handleNext} className="space-y-4 relative">
                  <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div 
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      {/* Name */}
                      <div className="flex flex-col space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-brand-primary/60 font-bold">Full Name</label>
                        <input
                          required
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleInputChange}
                          className="bg-brand-light/30 border border-brand-muted px-3 py-2 text-sm rounded focus:outline-none focus:border-brand-secondary font-sans text-brand-primary"
                          placeholder="Devendra Verma"
                        />
                      </div>

                      {/* Email & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-brand-primary/60 font-bold">Email Address</label>
                          <input
                            required
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleInputChange}
                            className="bg-brand-light/30 border border-brand-muted px-3 py-2 text-sm rounded focus:outline-none focus:border-brand-secondary font-sans text-brand-primary"
                            placeholder="dev@example.com"
                          />
                        </div>
                        <div className="flex flex-col space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-brand-primary/60 font-bold">Phone Number</label>
                          <input
                            required
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleInputChange}
                            className="bg-brand-light/30 border border-brand-muted px-3 py-2 text-sm rounded focus:outline-none focus:border-brand-secondary font-sans text-brand-primary"
                            placeholder="+91 99999 99999"
                          />
                        </div>
                      </div>

                      {/* Address */}
                      <div className="flex flex-col space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-brand-primary/60 font-bold">Delivery Address</label>
                        <input
                          required
                          type="text"
                          name="address"
                          value={form.address}
                          onChange={handleInputChange}
                          className="bg-brand-light/30 border border-brand-muted px-3 py-2 text-sm rounded focus:outline-none focus:border-brand-secondary font-sans text-brand-primary"
                          placeholder="Flat 402, Saffron Heights, Linking Road"
                        />
                      </div>

                      {/* City & Pincode */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-brand-primary/60 font-bold">City</label>
                          <input
                            required
                            type="text"
                            name="city"
                            value={form.city}
                            onChange={handleInputChange}
                            className="bg-brand-light/30 border border-brand-muted px-3 py-2 text-sm rounded focus:outline-none focus:border-brand-secondary font-sans text-brand-primary"
                            placeholder="Mumbai"
                          />
                        </div>
                        <div className="flex flex-col space-y-1">
                          <label className="text-[10px] uppercase tracking-wider text-brand-primary/60 font-bold">PIN Code</label>
                          <input
                            required
                            type="text"
                            name="pincode"
                            value={form.pincode}
                            onChange={handleInputChange}
                            className="bg-brand-light/30 border border-brand-muted px-3 py-2 text-sm rounded focus:outline-none focus:border-brand-secondary font-sans text-brand-primary"
                            placeholder="400001"
                          />
                        </div>
                      </div>

                      {/* Navigation buttons */}
                      <div className="pt-4 flex items-center justify-end">
                        <button
                          type="submit"
                          className="hoverable-btn flex items-center space-x-2 bg-brand-primary hover:bg-brand-secondary text-brand-bg px-6 py-3 rounded text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                        >
                          <span>Payment Method</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div 
                      key="step2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="flex flex-col space-y-3">
                        <label className="text-[10px] uppercase tracking-wider text-brand-primary/60 font-bold mb-1">
                          Select Payment Mode
                        </label>
                        
                        {/* Mock Payment Options */}
                        <div className="space-y-3">
                          <label className="flex items-center space-x-3 p-3 rounded border border-brand-muted/80 bg-brand-light/20 cursor-pointer hover:border-brand-secondary/60 transition-colors">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="cod"
                              checked={form.paymentMethod === "cod"}
                              onChange={handleInputChange}
                              className="accent-brand-secondary"
                            />
                            <div className="flex flex-col">
                              <span className="serif-header text-sm font-semibold text-brand-primary">Cash on Delivery (COD)</span>
                              <span className="text-[10px] text-brand-primary/50 font-sans">Pay with cash upon hand-delivery</span>
                            </div>
                          </label>

                          <label className="flex items-center space-x-3 p-3 rounded border border-brand-muted/80 bg-brand-light/20 cursor-pointer hover:border-brand-secondary/60 transition-colors">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="upi"
                              checked={form.paymentMethod === "upi"}
                              onChange={handleInputChange}
                              className="accent-brand-secondary"
                            />
                            <div className="flex flex-col">
                              <span className="serif-header text-sm font-semibold text-brand-primary">UPI (Google Pay / PhonePe / Paytm)</span>
                              <span className="text-[10px] text-brand-primary/50 font-sans">Instant payment via secure UPI scanner</span>
                            </div>
                          </label>

                          <label className="flex items-center space-x-3 p-3 rounded border border-brand-muted/80 bg-brand-light/20 cursor-pointer hover:border-brand-secondary/60 transition-colors">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="card"
                              checked={form.paymentMethod === "card"}
                              onChange={handleInputChange}
                              className="accent-brand-secondary"
                            />
                            <div className="flex flex-col">
                              <span className="serif-header text-sm font-semibold text-brand-primary">Credit / Debit Card</span>
                              <span className="text-[10px] text-brand-primary/50 font-sans">Visa, Mastercard, RuPay cards accepted</span>
                            </div>
                          </label>
                        </div>
                      </div>

                      {/* Info box */}
                      <div className="p-3 bg-brand-secondary/5 rounded border border-brand-secondary/15 text-[10px] leading-relaxed text-brand-secondary/80 font-sans">
                        💡 This is a premium client pitch demo. No real payments are processed. Click &ldquo;Confirm Order&rdquo; below to trigger a successful mock transaction flow.
                      </div>

                      {/* Navigation buttons */}
                      <div className="pt-4 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="hoverable-btn flex items-center space-x-2 text-brand-primary hover:text-brand-secondary text-xs font-semibold uppercase tracking-wider focus:outline-none"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back</span>
                        </button>
                        
                        <button
                          type="submit"
                          className="hoverable-btn flex items-center space-x-2 bg-brand-secondary hover:bg-brand-primary text-brand-bg px-6 py-3 rounded text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                        >
                          <span>Confirm Order</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div 
                      key="step3"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as any }}
                      className="py-8 flex flex-col items-center justify-center text-center space-y-5"
                    >
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", damping: 15 }}
                      >
                        <CheckCircle className="w-16 h-16 text-brand-secondary" />
                      </motion.div>

                      <div className="space-y-2">
                        <h3 className="serif-header text-2xl font-bold text-brand-primary">
                          Thank You, {form.name}!
                        </h3>
                        <p className="sans-body text-xs text-brand-primary/60 max-w-sm mx-auto leading-relaxed">
                          Your order of fine dry fruits is received. A confirmation has been sent to <strong className="text-brand-primary">{form.email}</strong>.
                        </p>
                      </div>

                      <div className="p-4 bg-brand-light rounded border border-brand-muted/40 text-[10px] font-mono text-left max-w-sm w-full space-y-1">
                        <p className="font-semibold text-brand-primary/80 uppercase mb-2 border-b border-brand-muted/30 pb-1">Demo Receipt</p>
                        <p>ID: #KCO-{Math.floor(100000 + Math.random() * 900000)}</p>
                        <p>Shipping: Hand-cured Parcel</p>
                        <p>Method: {form.paymentMethod.toUpperCase()}</p>
                        <p className="font-bold text-brand-primary mt-1 border-t border-brand-muted/30 pt-1">Total Paid: {formatINR(subtotal)}</p>
                      </div>

                      <button
                        type="button"
                        onClick={handleClose}
                        className="hoverable-btn px-6 py-2.5 bg-brand-primary hover:bg-brand-secondary text-brand-bg text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
                      >
                        Continue Exploring
                      </button>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </form>
              </div>

              {/* Right Column: Checkout Summary (Only visible on steps 1 and 2) */}
              {step !== 3 && (
                <div className="bg-brand-light/40 border-t md:border-t-0 md:border-l border-brand-muted/40 p-6 sm:p-8 md:w-2/5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="serif-header font-semibold text-sm text-brand-primary uppercase tracking-wider pb-3 border-b border-brand-muted/30 flex items-center space-x-2">
                      <ShoppingBag className="w-4 h-4" />
                      <span>Order Summary</span>
                    </h3>

                    {/* Miniature Item list */}
                    <div className="max-h-[220px] overflow-y-auto space-y-4 pr-1">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex items-center space-x-3 text-xs">
                          <div className="relative w-12 h-12 rounded bg-brand-light overflow-hidden flex-shrink-0 border border-brand-muted/20">
                            <img src={item.product.image} alt={item.product.name} className="object-cover w-full h-full" />
                          </div>
                          <div className="flex-grow min-w-0">
                            <h4 className="font-semibold text-brand-primary truncate">{item.product.name}</h4>
                            <span className="text-[10px] text-brand-primary/50 block">
                              Qty: {item.quantity} • {item.product.weight}
                            </span>
                          </div>
                          <span className="font-semibold text-brand-primary">{formatINR(item.product.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Totals */}
                  <div className="pt-6 border-t border-brand-muted/30 space-y-2 mt-6">
                    <div className="flex justify-between text-xs text-brand-primary/50">
                      <span>Subtotal</span>
                      <span className="font-semibold">{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-brand-primary/50">
                      <span>Delivery</span>
                      <span className="text-emerald-600 font-semibold uppercase tracking-wider text-[9px]">Free</span>
                    </div>
                    <div className="flex justify-between items-end pt-2 border-t border-brand-muted/30">
                      <span className="serif-header text-xs font-semibold text-brand-primary">Total</span>
                      <span className="serif-header text-lg font-bold text-brand-primary">{formatINR(subtotal)}</span>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
