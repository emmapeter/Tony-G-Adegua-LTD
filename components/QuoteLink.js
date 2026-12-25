"use client";

// Jumps to the quote builder with a product already chosen.
export default function QuoteLink({ product, className = "btn btn-red" }) {
  return (
    <a
      className={className}
      data-magnetic
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent("quote", { detail: product }))}
    >
      Request a quote<span className="sr-only"> for {product}</span>
    </a>
  );
}
