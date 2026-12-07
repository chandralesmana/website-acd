export function AcdLogo({ eager = false }: { eager?: boolean }) {
  return (
    <span className="inline-flex items-center rounded-[var(--radius-control)] bg-black px-2.5 py-1 align-middle">
      <img
        src="/images/acd-logo-ui.webp"
        alt="ACD By. Dona Collection"
        width={176}
        height={95}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="h-10 w-auto sm:h-11"
      />
    </span>
  );
}
