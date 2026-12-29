"use client";

import { T } from "@/components/site/T";
import { useI18n } from "@/i18n";
import { UPGRADES, type PieceKind, type Upgrade } from "@/lib/catalog";

/** Regular, silver or gold-plated chain (or earring fittings), with what each one adds. */
export function UpgradeChoice({
  kind,
  adds,
  value,
  onChange,
}: {
  kind: PieceKind;
  /** In shekels, the same for silver and gold. */
  adds: number;
  value: Upgrade | undefined;
  onChange: (value: Upgrade | undefined) => void;
}) {
  const { price } = useI18n();
  return (
    <fieldset className="mt-7">
      <legend className="font-semibold">
        <T k={`shop.upgrade.${kind}.title`} />
      </legend>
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
            <span className="flex-1">
              <T k={`shop.upgrade.${kind}.${option ?? "base"}`} />
            </span>
            <span className="text-muted-foreground">
              {option ? <span dir="ltr">+{price(adds)}</span> : <T k="shop.upgrade.included" />}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
