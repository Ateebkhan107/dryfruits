import React from "react";

export default function BotanicalLoader({ message = "Gathering harvests..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] w-full p-8 text-brand-primary">
      {/* Premium Leaf/Botanical Pulsing Icon */}
      <div className="relative mb-6">
        <svg
          className="w-16 h-16 text-brand-secondary animate-pulse-slow"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Detailed stylized leaves branch */}
          <path d="M12 22C12 22 12 13 19 10C17 9 14 9 12 11.5C10 9 7 9 5 10C12 13 12 22 12 22Z" />
          <path d="M12 15C12 15 15 11.5 19 11.5C17.5 10.5 15.5 10.5 14 12" />
          <path d="M12 15C12 15 9 11.5 5 11.5C6.5 10.5 8.5 10.5 10 12" />
          <path d="M12 8C12 8 14 5 17 5C15.5 4 13.5 4 12 6" />
          <path d="M12 8C12 8 10 5 7 5C8.5 4 10.5 4 12 6" />
        </svg>
        <div className="absolute inset-0 rounded-full border border-dashed border-brand-accent/40 animate-spin-slow" />
      </div>

      {/* Styled font */}
      <h3 className="serif-header text-xl font-medium tracking-wide text-brand-primary/80">
        {message}
      </h3>
      <p className="sans-body text-xs tracking-widest text-brand-accent uppercase mt-2">
        Kesar & Co.
      </p>
    </div>
  );
}
