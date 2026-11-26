import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { LogOut, Search, ShoppingCart } from "lucide-react";

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <header className="site-header hidden lg:flex">
        <Link to="/" className="site-header__brand">
          KURIO
        </Link>

        <nav className="site-header__nav" aria-label="Navegação principal">
          <Link to="/" className="site-header__link">
            Início
          </Link>
          <button type="button" className="site-header__link">
            Mercado
          </button>
          <button type="button" className="site-header__link">
            Criadores
          </button>
          <button type="button" className="site-header__link">
            Aprenda
          </button>
        </nav>

        <div className="site-header__actions">
          <button type="button" aria-label="Buscar">
            <Search size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Carrinho, 0 itens"
            className="relative"
          >
            <ShoppingCart size={24} aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-[6px] -right-[8px] flex h-[16px] w-[16px] items-center justify-center rounded-full border-2 border-[#140D0A] bg-[#D28A4C] text-[10px] font-medium text-[#140D0A]"
            >
              0
            </span>
          </button>
          <button
            type="button"
            className="site-header__login inline-flex items-center gap-[4px]"
          >
            <LogOut size={20} aria-hidden="true" />
            Entrar
          </button>
        </div>
      </header>

      <Outlet />
    </>
  )
}