"use client";

import { useI18n } from "@/i18n";
import { UPGRADE_ILS, UPGRADES, type PieceKind, type Upgrade } from "@/lib/catalog";

/** Regular, silver or gold-plated chain (or earring fittings), with what each one adds. */
export function UpgradeChoice({
  kind,
  value,
  onChange,
}: {
  kind: PieceKind;
  value: Upgrade | undefined;
  onChange: (value: Upgrade | undefined) => void;
}) {
  const { t, price } = useI18n();
  const labels = t.shop.upgrade[kind];
  return (
    <fieldset className="mt-7">
      <legend className="font-semibold">{labels.title}</legend>
      <div className="mt-3 grid gap-2">
        {([undefined, ...UPGRADES] as const).map((option) => (
          <label
            key={option ?? "base"}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-border px-4 py-2 transition-colors duration-200 hover:border-navy has-checked:border-navy has-checked:bg-turquoise-soft/45 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy"
          >
            <input
              type="radio"
              name="upgrade"
              className="size-4 shrink-0 accent-navy outline-none"
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span className="flex-1">{labels[option ?? "base"]}</span>
            <span className="text-muted-foreground">
              {option ? (
                <span dir="ltr">+{price(UPGRADE_ILS[kind])}</span>
              ) : (
                t.shop.upgrade.included
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
