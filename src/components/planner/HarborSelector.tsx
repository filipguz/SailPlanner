"use client";

import { useState } from "react";
import { Harbor } from "@/lib/types";
import { HARBORS } from "@/lib/data";

interface HarborSelectorProps {
  label: string;
  value?: Harbor;
  onChange: (harbor: Harbor) => void;
  exclude?: string;
  icon?: React.ReactNode;
}

const countryGroups = [
  { country: "NO", label: "Norway", flag: "🇳🇴" },
  { country: "DK", label: "Denmark", flag: "🇩🇰" },
  { country: "SE", label: "Sweden", flag: "🇸🇪" },
];

export function HarborSelector({ label, value, onChange, exclude, icon }: HarborSelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = HARBORS.filter(
    (h) =>
      h.id !== exclude &&
      (search === "" || h.name.toLowerCase().includes(search.toLowerCase()) || h.countryName.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="relative">
      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
        {label}
      </label>

      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left glass rounded-xl px-4 py-3.5 transition-all duration-200 hover:border-cyan-500/30 focus:outline-none focus:border-cyan-500/50 group"
        style={{ border: open ? "1px solid rgba(34,211,238,0.3)" : undefined }}
      >
        {value ? (
          <div className="flex items-center gap-3">
            <span className="text-xl">{value.flag}</span>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-slate-100 text-sm">{value.name}</div>
              <div className="text-xs text-slate-500 truncate">{value.countryName}</div>
            </div>
            <svg className={`w-4 h-4 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {icon && <div className="text-slate-500">{icon}</div>}
            <span className="text-slate-500 text-sm">Select harbor...</span>
            <svg className={`w-4 h-4 text-slate-600 ml-auto transition-transform ${open ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        )}
      </button>

      {open && (
        <div className="absolute z-50 w-full mt-2 glass-dark rounded-xl overflow-hidden shadow-2xl shadow-black/50"
          style={{ border: "1px solid rgba(34,211,238,0.15)" }}>
          <div className="p-3 border-b border-slate-800">
            <input
              type="text"
              placeholder="Search harbors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-200 placeholder-slate-600 outline-none"
              autoFocus
            />
          </div>

          <div className="max-h-64 overflow-y-auto">
            {countryGroups.map(({ country, label: groupLabel, flag }) => {
              const harbors = filtered.filter((h) => h.country === country);
              if (harbors.length === 0) return null;
              return (
                <div key={country}>
                  <div className="px-4 py-1.5 text-[10px] font-bold text-slate-600 uppercase tracking-widest bg-slate-900/50">
                    {flag} {groupLabel}
                  </div>
                  {harbors.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => { onChange(h); setOpen(false); setSearch(""); }}
                      className={`w-full text-left px-4 py-3 hover:bg-cyan-500/5 transition-colors flex items-center gap-3
                        ${value?.id === h.id ? "bg-cyan-500/10" : ""}
                      `}
                    >
                      <span className="text-base">{h.flag}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-200">{h.name}</div>
                        <div className="text-xs text-slate-600 truncate">{h.description}</div>
                      </div>
                      {value?.id === h.id && (
                        <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
