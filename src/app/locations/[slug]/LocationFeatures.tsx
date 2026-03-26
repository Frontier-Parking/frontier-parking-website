"use client";

import FadeIn from "@/components/ui/FadeIn";

export default function LocationFeatures({ features }: { features: readonly string[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {features.map((feature, i) => (
        <FadeIn key={feature} delay={i * 0.08}>
          <div className="flex items-start gap-3 bg-white rounded-lg p-4 border border-border">
            <svg
              className="w-5 h-5 text-green-700 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-gray-700">{feature}</span>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
