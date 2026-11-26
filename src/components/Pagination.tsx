import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

type Props = {
  page: number;
  totalPages: number;
};

const base =
  "flex h-[35px] w-[35px] items-center justify-center rounded-[4px] text-[18px] leading-[16px]";

export function Pagination({ page, totalPages }: Props) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginação" className="mt-[48px] flex justify-end">
      <ul className="flex items-center gap-[8px]">
        {pages.map((p) => (
          <li key={p}>
            <Link
              to="/"
              search={{ page: p }}
              aria-label={`Página ${p}`}
              aria-current={p === page ? "page" : undefined}
              className={`${base} ${
                p === page
                  ? "bg-[#D28A4C] font-bold text-[#140D0A]"
                  : "border border-[#3F2319] text-[#F5F1EB]"
              }`}
            >
              {p}
            </Link>
          </li>
        ))}
        {page < totalPages && (
          <li>
            <Link
              to="/"
              search={{ page: page + 1 }}
              aria-label="Próxima página"
              className={`${base} border border-[#3F2319] text-[#F5F1EB]`}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}