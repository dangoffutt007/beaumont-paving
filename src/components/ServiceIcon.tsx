export function ServiceIcon({ slug }: { slug: string }) {
  const common = { className: "icon", viewBox: "0 0 48 48", fill: "none", "aria-hidden": true as const };
  if (slug.includes("stripe") || slug.includes("ada")) {
    return (
      <svg {...common}>
        <rect x="6" y="10" width="36" height="28" stroke="currentColor" strokeWidth="2" />
        <path d="M16 10v28M32 10v28M6 24h36" stroke="#E5A00D" strokeWidth="2" />
      </svg>
    );
  }
  if (slug.includes("seal")) {
    return (
      <svg {...common}>
        <path d="M8 30c8-10 24-10 32 0" stroke="currentColor" strokeWidth="2" />
        <path d="M10 34h28" stroke="#E5A00D" strokeWidth="3" />
        <path d="M18 14h12v8H18z" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (slug.includes("repair")) {
    return (
      <svg {...common}>
        <path d="M8 34h32" stroke="currentColor" strokeWidth="2" />
        <path d="M14 34V22l10-8 10 8v12" stroke="currentColor" strokeWidth="2" />
        <path d="M22 34v-8h4v8" stroke="#E5A00D" strokeWidth="2" />
      </svg>
    );
  }
  if (slug.includes("industrial")) {
    return (
      <svg {...common}>
        <path d="M6 34h36" stroke="currentColor" strokeWidth="2" />
        <path d="M10 34V18h10v16M22 34V12h16v22" stroke="currentColor" strokeWidth="2" />
        <path d="M26 18h8M26 24h8" stroke="#E5A00D" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M6 32h36" stroke="currentColor" strokeWidth="2" />
      <path d="M10 32c4-12 24-12 28 0" stroke="#E5A00D" strokeWidth="2" />
      <path d="M16 20h16" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
