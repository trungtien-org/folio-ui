/**
 * @registry
 * name="weather-almanac"
 * type="block"
 * title="Weather Almanac"
 * description="Classical newspaper almanac weather & barometric report with custom ink glyphs, city switcher, and 5-day forecast ledger."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface AlmanacCity {
  id: string;
  city: string;
  tempC: number;
  condition: string;
  pressure: string;
  humidity: string;
  sunrise: string;
  moon: string;
  forecast: { day: string; hi: number; lo: number; note: string }[];
}

export interface WeatherAlmanacProps {
  cities?: AlmanacCity[];
  className?: string;
}

const DEFAULT_CITIES: AlmanacCity[] = [
  {
    id: "saigon",
    city: "Saigon",
    tempC: 29,
    condition: "Warm Dry Monsoon Breeze",
    pressure: "1012 hPa",
    humidity: "64%",
    sunrise: "06:08",
    moon: "Waning Gibbous",
    forecast: [
      { day: "TUE", hi: 31, lo: 23, note: "Clear" },
      { day: "WED", hi: 30, lo: 23, note: "Fair" },
      { day: "THU", hi: 29, lo: 22, note: "Breezy" },
      { day: "FRI", hi: 31, lo: 24, note: "Sunny" },
      { day: "SAT", hi: 30, lo: 23, note: "Light Cloud" },
    ],
  },
  {
    id: "hanoi",
    city: "Hanoi",
    tempC: 19,
    condition: "Crisp Winter Mist",
    pressure: "1019 hPa",
    humidity: "71%",
    sunrise: "06:31",
    moon: "Waning Gibbous",
    forecast: [
      { day: "TUE", hi: 21, lo: 14, note: "Misty" },
      { day: "WED", hi: 22, lo: 15, note: "Dry" },
      { day: "THU", hi: 20, lo: 13, note: "Overcast" },
      { day: "FRI", hi: 18, lo: 12, note: "Cool" },
      { day: "SAT", hi: 21, lo: 14, note: "Bright" },
    ],
  },
  {
    id: "kyoto",
    city: "Kyoto",
    tempC: 8,
    condition: "Clear Cedar Frost",
    pressure: "1023 hPa",
    humidity: "52%",
    sunrise: "07:03",
    moon: "Waning Gibbous",
    forecast: [
      { day: "TUE", hi: 10, lo: 2, note: "Crisp" },
      { day: "WED", hi: 9, lo: 1, note: "Clear" },
      { day: "THU", hi: 7, lo: 0, note: "Flurries" },
      { day: "FRI", hi: 9, lo: 2, note: "Sunny" },
      { day: "SAT", hi: 11, lo: 3, note: "Calm" },
    ],
  },
];

export function WeatherAlmanac({
  cities = DEFAULT_CITIES,
  className,
}: WeatherAlmanacProps) {
  const { playSound } = useFolio();
  const [cityId, setCityId] = React.useState(cities[0]?.id ?? "saigon");
  const active = cities.find((c) => c.id === cityId) ?? cities[0];

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--folio-border)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--folio-accent)] font-bold">
            DAILY PRESS ALMANAC
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            Weather &amp; Barometric Report
          </h3>
        </div>
        <div className="flex gap-1">
          {cities.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                playSound("page-turn", 0.2);
                setCityId(c.id);
              }}
              className={cn(
                "folio-focus folio-font-mono text-[11px] px-2.5 py-1 border rounded-[var(--folio-radius-sm)] cursor-pointer",
                c.id === active.id
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-muted)] border-[var(--folio-rule)]",
              )}
            >
              {c.city}
            </button>
          ))}
        </div>
      </div>

      {/* Main Alamanac Readout */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-6 flex items-center gap-4">
          <svg
            width="54"
            height="54"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="text-[var(--folio-accent)] shrink-0"
            aria-hidden="true"
          >
            <circle cx="24" cy="24" r="9" />
            <path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.5 3.5M34 34l3.5 3.5M37.5 10.5L34 14M14 34l-3.5 3.5" />
          </svg>
          <div>
            <div className="folio-font-display text-4xl font-bold tabular-nums text-[var(--folio-fg)] leading-none">
              {active.tempC}°C
            </div>
            <div className="folio-font-serif text-sm text-[var(--folio-muted)] mt-1">
              {active.condition}
            </div>
          </div>
        </div>

        <div className="sm:col-span-6 grid grid-cols-2 gap-2 folio-inset p-3 folio-font-mono text-[11px]">
          <div>
            <span className="text-[var(--folio-muted)] block text-[11px]">BAROMETER</span>
            <strong>{active.pressure}</strong>
          </div>
          <div>
            <span className="text-[var(--folio-muted)] block text-[11px]">HUMIDITY</span>
            <strong>{active.humidity}</strong>
          </div>
          <div>
            <span className="text-[var(--folio-muted)] block text-[11px]">SUNRISE</span>
            <strong>{active.sunrise}</strong>
          </div>
          <div>
            <span className="text-[var(--folio-muted)] block text-[11px]">LUNAR</span>
            <strong>{active.moon}</strong>
          </div>
        </div>
      </div>

      {/* 5-Day Ledger */}
      <div className="grid grid-cols-5 divide-x divide-[var(--folio-rule)] border-t border-[var(--folio-rule)] pt-3 text-center">
        {active.forecast.map((d) => (
          <div key={d.day} className="px-1 space-y-1">
            <div className="folio-font-mono text-[11px] font-bold text-[var(--folio-muted)]">
              {d.day}
            </div>
            <div className="folio-font-mono text-xs font-bold tabular-nums text-[var(--folio-fg)]">
              {d.hi}° <span className="text-[var(--folio-muted)] font-normal">/ {d.lo}°</span>
            </div>
            <div className="text-[11px] text-[var(--folio-muted)] truncate">{d.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
