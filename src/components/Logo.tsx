import { siteConfig } from "@/content/config";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg width="38" height="42" viewBox="0 0 38 42" fill="none" aria-hidden="true">
        <path
          d="M19 6.6c-2.7 0-3.5-1.8-6.6-1.8-3.2 0-5.2 2.6-5.2 6.5 0 5.2 1.8 7.4 2.6 12.1.6 3.3 1 7.8 3.2 7.8 2.3 0 1.9-5.2 2.9-8.1.5-1.3 1-1.8 3.1-1.8s2.6.5 3.1 1.8c1 2.9.6 8.1 2.9 8.1 2.2 0 2.6-4.5 3.2-7.8.8-4.7 2.6-6.9 2.6-12.1 0-3.9-2-6.5-5.2-6.5-3.1 0-3.9 1.8-6.6 1.8Z"
          stroke={light ? "#E6D9C1" : "var(--color-gold)"}
          strokeWidth="1.6"
        />
        <path
          d="M4 35.5c3.2-2.6 6.3-2.6 9.5 0 3.2 2.6 6.3 2.6 9.5 0 3.2-2.6 6.3-2.6 9.5 0"
          stroke={light ? "#ffffff" : "var(--color-teal)"}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-semibold uppercase tracking-[0.14em] ${
            light ? "text-white" : "text-ink"
          }`}
        >
          {siteConfig.brand.name}
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.32em] ${
            light ? "text-gold-light" : "text-gold"
          }`}
        >
          {siteConfig.brand.sub}
        </span>
      </span>
    </span>
  );
}
