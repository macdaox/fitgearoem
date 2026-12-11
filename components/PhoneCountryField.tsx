"use client";

import { useId, useState } from "react";
import { findPhoneRegions, phoneRegions } from "@/lib/inquiry-phone";

type PhoneRegion = (typeof phoneRegions)[number];

export function PhoneCountryField() {
  const id = useId();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<PhoneRegion>();
  const [open, setOpen] = useState(false);
  const matches = findPhoneRegions(query);
  const visible = open && !selected && query.trim().length > 0;

  function select(region: PhoneRegion) {
    setSelected(region);
    setQuery(`${region.code} ${region.name}`);
    setOpen(false);
    document.getElementById(id)?.focus();
  }

  return (
    <div
      className="relative grid min-w-0 gap-2 text-sm font-medium text-graphite"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && visible) {
          event.stopPropagation();
          setOpen(false);
        }
      }}
    >
      <label htmlFor={id}>Country calling code</label>
      <input type="hidden" name="whatsappRegion" value={selected?.id ?? query} />
      <input
        id={id}
        type="text"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setSelected(undefined);
          setQuery(event.target.value);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || !visible) return;
          event.preventDefault();
          if (matches.length === 1) select(matches[0]);
          else event.currentTarget.parentElement?.querySelector("button")?.focus();
        }}
        placeholder="+1, +44, +86 or country"
        autoComplete="off"
        maxLength={100}
        className="h-12 min-w-0 rounded-[8px] border border-line bg-white px-3 text-ink outline-none transition focus:border-ocean"
      />
      {visible && (
        <div aria-label="Matching countries or regions" className="absolute top-full z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-[8px] border border-line bg-white shadow-soft">
          {matches.length ? matches.map((region) => (
            <button
              key={region.id}
              type="button"
              onClick={() => select(region)}
              className="flex w-full items-center gap-3 px-3 py-2 text-left text-ink hover:bg-mist focus:bg-mist"
            >
              <span className="shrink-0 font-semibold">{region.code}</span> {region.name}
            </button>
          )) : <p className="px-3 py-2">No matching calling code or country.</p>}
        </div>
      )}
    </div>
  );
}
