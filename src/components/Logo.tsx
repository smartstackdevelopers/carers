export function LogoMark({ size = 38 }: { size?: number }) {
  // A calm monogram: a roofline over an open doorway.
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="11" fill="currentColor" className="logo__mark-bg" />
      <path d="M10 19.5 20 11l10 8.5" fill="none" stroke="#F7F5F0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 29v-6.2a5 5 0 0 1 10 0V29" fill="none" stroke="#A8B9A2" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <LogoMark />
      <span className="logo__text">
        <strong>Smart Stack</strong>
        <small>Home Care · Careers</small>
      </span>
    </span>
  );
}
