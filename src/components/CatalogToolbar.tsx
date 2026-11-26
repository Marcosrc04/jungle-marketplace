import { ChevronDown } from "lucide-react";

const tabs = [
  { label: "Todos os NFTs", active: true },
  { label: "Novos lançamentos" },
  { label: "Em alta" },
];

export function CatalogToolbar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-[20px] gap-y-[12px]">
      <div role="tablist" aria-label="Seções do catálogo" className="flex gap-[20px]">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={tab.active ?? false}
            className={`border-b-2 pb-[4px] text-[14px] leading-[16px] font-bold lg:text-[15px] lg:font-medium ${
              tab.active
                ? "border-[#D28A4C] text-[#E89B55]"
                : "border-transparent text-[#F5F1EB]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="hidden items-center gap-[4px] text-[15px] leading-[20px] text-[#F5F1EB] lg:flex"
      >
        <span>Ordenar por:</span>
        <span>Listados recentemente</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
    </div>
  );
}