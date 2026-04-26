"use client";

import { useState, type FormEvent } from "react";

export default function ReservationSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In a real app this would POST to an API route
    setSubmitted(true);
  }

  return (
    <section
      id="reserve"
      className="py-[120px] bg-[#282a2b] px-6 md:px-[80px] relative overflow-hidden"
    >
      {/* Background accent glow */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{ background: "radial-gradient(circle, #8B0000, transparent)" }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-label-caps text-[#d3c5aa] mb-4 block">JOIN US</span>
          <h2 className="text-h2 text-[#e2e2e2]">Reserve Your Table</h2>
        </div>

        {submitted ? (
          <div className="bg-[#242424] p-12 rounded-sm glass-border ambient-shadow text-center flex flex-col items-center gap-6">
            <span
              className="material-symbols-outlined text-6xl text-[#8B0000]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
            <h3 className="text-h3 text-[#e2e2e2]">Reservation Received!</h3>
            <p className="text-body-md text-[#c4c7c7]">
              Thank you for your reservation request. We will confirm your
              booking via phone or email shortly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 px-8 py-4 bg-[#8B0000] text-white text-label-caps tracking-widest hover:bg-[#920703] transition-colors duration-300"
            >
              MAKE ANOTHER RESERVATION
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            id="reservation-form"
            className="bg-[#242424] p-8 md:p-12 rounded-sm glass-border ambient-shadow flex flex-col gap-8"
          >
            {/* Row 1: Name + Phone */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label htmlFor="res-name" className="text-label-caps text-[#8e9192] mb-3">
                  Full Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  placeholder="e.g. Jane Kim"
                  required
                  className="input-line"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="res-phone" className="text-label-caps text-[#8e9192] mb-3">
                  Phone Number
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  placeholder="e.g. 021 234 5678"
                  required
                  className="input-line"
                />
              </div>
            </div>

            {/* Row 2: Guests + Date + Time */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col">
                <label htmlFor="res-guests" className="text-label-caps text-[#8e9192] mb-3">
                  Guests
                </label>
                <input
                  id="res-guests"
                  type="number"
                  min={1}
                  max={30}
                  placeholder="2"
                  required
                  className="input-line"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="res-date" className="text-label-caps text-[#8e9192] mb-3">
                  Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  required
                  className="input-line"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="res-time" className="text-label-caps text-[#8e9192] mb-3">
                  Time
                </label>
                <input
                  id="res-time"
                  type="time"
                  required
                  className="input-line"
                />
              </div>
            </div>

            {/* Row 3: Special Requests */}
            <div className="flex flex-col">
              <label htmlFor="res-requests" className="text-label-caps text-[#8e9192] mb-3">
                Special Requests (Optional)
              </label>
              <input
                id="res-requests"
                type="text"
                placeholder="Allergies, celebrations, seating preferences…"
                className="input-line"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="reservation-submit-btn"
              className="mt-4 px-8 py-4 bg-[#8B0000] text-white text-label-caps tracking-widest hover:bg-[#920703] active:scale-95 transition-all duration-300 w-full md:w-auto self-center shadow-[0_8px_24px_rgba(139,0,0,0.4)]"
            >
              CONFIRM RESERVATION
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
