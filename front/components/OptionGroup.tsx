type OptionItem<T extends string> = {
  value: T;
  label: string;
  swatch?: string;
};

type OptionGroupProps<T extends string> = {
  legend: string;
  name: string;
  value: T;
  options: readonly OptionItem<T>[];
  onChange: (value: T) => void;
  columns?: 2 | 3;
  hint?: string;
};

const columnClass = {
  2: "grid-cols-2",
  3: "grid-cols-3",
} as const;

export default function OptionGroup<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
  columns = 3,
  hint,
}: OptionGroupProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>

      <div className={`grid gap-2 ${columnClass[columns]}`}>
        {options.map((option) => (
          <label key={option.value} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="flex items-center justify-center gap-2 rounded-xl border border-border px-3 py-2 text-center text-sm text-muted transition-colors hover:text-foreground peer-checked:border-accent-primary peer-checked:font-semibold peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-primary">
              {option.swatch && (
                <span
                  aria-hidden="true"
                  data-accent={option.swatch}
                  className="swatch h-4 w-4 shrink-0 rounded-full"
                />
              )}
              {option.label}
            </span>
            <span
              aria-hidden="true"
              className="absolute right-2 top-1 hidden text-xs text-accent-primary peer-checked:block"
            >
              ✓
            </span>
          </label>
        ))}
      </div>

      {hint && <p className="mt-2 text-xs text-muted">{hint}</p>}
    </fieldset>
  );
}