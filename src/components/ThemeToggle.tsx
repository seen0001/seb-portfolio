import type { Theme } from "@/lib/theme/useTheme";

type Props = {
  theme: Theme;
  onChange: (theme: Theme) => void;
};

export function ThemeToggle({ onChange, theme }: Props) {
  const isDark = theme === "dark";

  return (
    <fieldset
      aria-label="Color theme"
      className="relative h-10 w-[168px] overflow-hidden rounded-full border border-ruleStrong bg-bg text-[10px] font-semibold uppercase tracking-[0.18em] has-[:focus-visible]:outline-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-fg has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-bg"
    >
      <div
        aria-hidden="true"
        className={`absolute inset-y-[2px] left-[2px] w-[calc(50%-4px)] rounded-full bg-fg transition-transform duration-200 ease-out ${
          isDark ? "translate-x-[calc(100%+4px)]" : "translate-x-0"
        }`}
      />

      <legend className="sr-only">Theme</legend>

      <div className="relative grid h-full grid-cols-2">
        <label className="flex cursor-pointer items-center justify-center">
          <input
            checked={!isDark}
            className="sr-only"
            name="theme"
            type="radio"
            value="light"
            onChange={() => onChange("light")}
          />
          <span className={isDark ? "text-fg" : "text-bg"}>Light</span>
        </label>

        <label className="flex cursor-pointer items-center justify-center">
          <input
            checked={isDark}
            className="sr-only"
            name="theme"
            type="radio"
            value="dark"
            onChange={() => onChange("dark")}
          />
          <span className={isDark ? "text-bg" : "text-fg"}>Dark</span>
        </label>
      </div>
    </fieldset>
  );
}

