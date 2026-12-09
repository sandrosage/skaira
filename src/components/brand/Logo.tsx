// SKAIRA wordmark: clean, bold type (brand font), no symbol.
// The accessible name comes from the surrounding link.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" translate="no" className={`text-[1.35rem] font-extrabold leading-none tracking-[-0.03em] ${className}`}>
      SKAIRA
    </span>
  );
}
