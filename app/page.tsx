"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main
      style={{
        minHeight: "100svh",
        width: "100%",
        background: "#090909",
        color: "#f5f5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 24px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <section style={{ width: "100%", maxWidth: 568, transform: "translateY(-2px)" }}>
        <svg
          width="76"
          height="76"
          viewBox="0 0 76 76"
          fill="none"
          aria-hidden="true"
          style={{ display: "block", marginBottom: 72 }}
        >
          <path d="M29.5 9.8c3.7-6.5 13.3-6.5 17 0l25 44.1c3.7 6.5-1 14.6-8.5 14.6H13c-7.5 0-12.2-8.1-8.5-14.6l25-44.1Z" stroke="currentColor" strokeWidth="5.5" strokeLinejoin="round"/>
          <path d="M38 25v17" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
          <circle cx="38" cy="53" r="3.8" fill="currentColor"/>
        </svg>

        <h1 style={{ fontSize: "clamp(34px, 7vw, 54px)", lineHeight: 1.15, letterSpacing: "-1.7px", fontWeight: 700, margin: "0 0 38px" }}>
          This page couldn’t load
        </h1>
        <p style={{ fontSize: "clamp(19px, 4vw, 27px)", lineHeight: 1.4, margin: "0 0 52px", color: "#e5e5e5" }}>
          Reload to try again or go back.
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              minWidth: 161,
              height: 68,
              border: "none",
              borderRadius: 13,
              background: "#f4f4f4",
              color: "#111",
              fontSize: 25,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Reload
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            style={{
              minWidth: 135,
              height: 68,
              border: "2px solid #292929",
              borderRadius: 13,
              background: "transparent",
              color: "#f4f4f4",
              fontSize: 25,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Back
          </button>
        </div>
      </section>
    </main>
  );
}
