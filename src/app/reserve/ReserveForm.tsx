"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { LOCATIONS, PASS_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function ReserveFormInner() {
  const searchParams = useSearchParams();
  const preselectedLocation = searchParams.get("location") || "";

  const [step, setStep] = useState(1);
  const [location, setLocation] = useState(preselectedLocation);
  const [pass, setPass] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const selectedPass = PASS_OPTIONS.find((p) => p.id === pass);
  const selectedLocation = LOCATIONS.find((l) => l.slug === location);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setConfirmed(true);
  }

  if (confirmed) {
    return (
      <FadeIn>
        <div className="bg-green-50 rounded-2xl border border-green-200/50 p-10 md:p-14 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-3">
            You&apos;re all set
          </h2>
          <p className="text-gray-500 leading-relaxed mb-2">
            Your spot at <span className="font-medium text-charcoal">{selectedLocation?.name}</span> has
            been reserved.
          </p>
          <p className="text-gray-400 text-sm">
            Check your email for confirmation and access details.
          </p>
        </div>
      </FadeIn>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-10">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors",
                step >= s
                  ? "bg-green-800 text-white"
                  : "bg-gray-100 text-gray-400"
              )}
            >
              {s}
            </div>
            <span
              className={cn(
                "text-xs font-medium uppercase tracking-wider hidden sm:block",
                step >= s ? "text-charcoal" : "text-gray-400"
              )}
            >
              {s === 1 ? "Location" : s === 2 ? "Pass" : "Details"}
            </span>
            {s < 3 && (
              <div
                className={cn(
                  "flex-1 h-px",
                  step > s ? "bg-green-800" : "bg-gray-200"
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Location */}
      {step === 1 && (
        <FadeIn>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-2">
              Choose your location
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Select the lot closest to where you live or take classes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LOCATIONS.map((loc) => (
                <button
                  key={loc.slug}
                  type="button"
                  onClick={() => setLocation(loc.slug)}
                  className={cn(
                    "text-left rounded-xl border p-5 transition-all",
                    location === loc.slug
                      ? "border-green-700 bg-green-50/50 ring-1 ring-green-700"
                      : "border-border bg-white hover:border-gray-300"
                  )}
                >
                  <h3 className="font-semibold text-charcoal mb-1">
                    {loc.name}
                  </h3>
                  <p className="text-xs text-gray-500">{loc.distance}</p>
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <Button
                onClick={() => location && setStep(2)}
                className={cn(!location && "opacity-50 cursor-not-allowed")}
              >
                Continue
              </Button>
            </div>
          </div>
        </FadeIn>
      )}

      {/* Step 2: Pass */}
      {step === 2 && (
        <FadeIn>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-2">
              Select your pass
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              {selectedLocation?.name} — choose the duration that works for you.
            </p>

            <div className="space-y-3">
              {PASS_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPass(option.id)}
                  className={cn(
                    "w-full text-left rounded-xl border p-5 transition-all flex items-center justify-between",
                    pass === option.id
                      ? "border-green-700 bg-green-50/50 ring-1 ring-green-700"
                      : "border-border bg-white hover:border-gray-300"
                  )}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-charcoal">
                        {option.label}
                      </h3>
                      {"badge" in option && option.badge && (
                        <span className="bg-gold text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                          {option.badge}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-xl font-bold text-charcoal">
                    ${option.price}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-between">
              <Button variant="secondary" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                onClick={() => pass && setStep(3)}
                className={cn(!pass && "opacity-50 cursor-not-allowed")}
              >
                Continue
              </Button>
            </div>
          </div>
        </FadeIn>
      )}

      {/* Step 3: Details & Payment */}
      {step === 3 && (
        <FadeIn>
          <form onSubmit={handleSubmit}>
            <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-2">
              Complete your reservation
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Enter your details to secure your spot.
            </p>

            {/* Order summary */}
            <div className="bg-cream rounded-xl p-5 mb-8 border border-border/50">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">Location</span>
                <span className="font-medium text-charcoal">
                  {selectedLocation?.name}
                </span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">Pass</span>
                <span className="font-medium text-charcoal">
                  {selectedPass?.label}
                </span>
              </div>
              <div className="border-t border-border/50 mt-3 pt-3 flex justify-between">
                <span className="font-semibold text-charcoal">Total</span>
                <span className="font-bold text-charcoal text-lg">
                  ${selectedPass?.price}
                </span>
              </div>
            </div>

            {/* Contact before proceeding */}
            <div className="bg-gold/10 rounded-2xl border border-gold/30 p-8 md:p-10 text-center mb-8">
              <div className="w-14 h-14 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-5">
                <svg className="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-charcoal mb-3">
                Contact us to complete your reservation
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-md mx-auto">
                Please reach out before proceeding with payment so we can confirm availability and get you set up.
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-charcoal">
                  <span className="font-medium">Email:</span>{" "}
                  <a href="mailto:shilohgersenson@gmail.com" className="text-green-800 hover:underline">
                    shilohgersenson@gmail.com
                  </a>
                </p>
                <p className="text-charcoal">
                  <span className="font-medium">Phone:</span>{" "}
                  <a href="tel:2316313670" className="text-green-800 hover:underline">
                    (231) 631-3670
                  </a>
                </p>
              </div>
            </div>

            <div className="flex justify-start">
              <Button variant="secondary" onClick={() => setStep(2)} type="button">
                Back
              </Button>
            </div>
          </form>
        </FadeIn>
      )}
    </div>
  );
}

export default function ReserveForm() {
  return (
    <Suspense fallback={<div className="h-96" />}>
      <ReserveFormInner />
    </Suspense>
  );
}
