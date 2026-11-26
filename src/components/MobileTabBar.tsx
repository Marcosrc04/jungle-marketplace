// Menu inferior fixo (só aparece abaixo do breakpoint lg).
// Os itens ainda são visuais: só "Início" navega. Ligue os outros
// conforme as rotas forem criadas.
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

// Ícones preenchidos, como no Figma
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  );
}

// Recorte redondo no topo do menu: raio de 42px em volta de um botão de 32px
const notch = "radial-gradient(circle at 50% 0, transparent 41.5px, #000 42px)";

const itemClass = "flex h-11 w-11 items-center justify-center text-[#CFB28C]";

export function MobileTabBar() {
  return (
    <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-50 lg:hidden">
      {/* Fundo separado, para o recorte não cortar o botão central */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 drop-shadow-[0_-6px_16px_rgba(10,6,4,0.45)]"
      >
        <div
          className="h-full w-full rounded-t-[30px] bg-[#241612]"
          style={{ maskImage: notch, WebkitMaskImage: notch }}
        />
      </div>

      <div className="mx-auto grid h-[94px] max-w-[414px] grid-cols-5 place-items-center px-3">
        <Link to="/" aria-label="Início" className={`${itemClass} !text-[#E89B55]`}>
          <Icon>
            <path d="M3 10.5 12 3l9 7.500V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
          </Icon>
        </Link>

        <button type="button" aria-label="Favoritos" disabled className={itemClass}>
          <Icon>
            <path d="M12 21s-9-5.200-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.800-9 12-9 12z" />
          </Icon>
        </button>

        {/* Espaço vazio da coluna central */}
        <span aria-hidden="true" />

        <button type="button" aria-label="Carrinho" disabled className={itemClass}>
          <Icon>
            <path d="M2 3h3.500l.700 3H22l-2.500 10H7.500L4 5H2z" />
            <circle cx="9" cy="20" r="1.800" />
            <circle cx="18" cy="20" r="1.800" />
          </Icon>
        </button>

        <button type="button" aria-label="Perfil" disabled className={itemClass}>
          <Icon>
            <circle cx="12" cy="7" r="4.500" />
            <path d="M4 21c0-5 3.500-7.500 8-7.500s8 2.500 8 7.500z" />
          </Icon>
        </button>
      </div>

      {/* Botão central: o meio dele fica na borda de cima do menu */}
      <button
        type="button"
        aria-label="Escanear"
        disabled
        className="absolute top-0 left-1/2 flex h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-b from-[#8a5c37] to-[#D28A4C] text-[#F5F1EB]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 9V8a4 4 0 0 1 4-4h1M15 4h1a4 4 0 0 1 4 4v1M20 15v1a4 4 0 0 1-4 4h-1M9 20H8a4 4 0 0 1-4-4v-1M3 12h18" />
        </svg>
      </button>
    </nav>
  );
}