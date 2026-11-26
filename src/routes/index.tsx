import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { useNfts } from "../api/useNfts";
import heroImage from "../assets/macaco-hero.png";
import { MobileTabBar } from "../components/MobileTabBar";
import { FiltersSidebar } from "../components/FiltersSidebar";
import { FeaturedNft } from "../components/FeaturedNft";
import { CatalogToolbar } from "../components/CatalogToolbar";
import { Pagination } from "../components/Pagination";
import { PromoCards } from "../components/PromoCards";
import { MintDiary } from "../components/MintDiary";
import { SiteFooter } from "../components/SiteFooter";

const tabs = [
  { value: undefined, label: "Todos os NFTs" },
  { value: "new", label: "Novos lançamentos" },
  { value: "trending", label: "Em alta" },
] as const;

type Tab = "new" | "trending";

export const Route = createFileRoute("/")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { page?: number; tab?: Tab; q?: string } => {
    const page = Math.floor(Number(search.page));
    const tab =
      search.tab === "new" || search.tab === "trending" ? search.tab : undefined;
    // Um número digitado na busca chega aqui como number, por isso o String()
    const q = String(search.q ?? "").trim() || undefined;
    return { page: page >= 1 ? page : undefined, tab, q };
  },
  component: Home,
});

function Home() {
  const { page = 1, tab, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data, isPending, isError } = useNfts({ page, limit: 9, q });

  // Guarda a busca na URL e volta para a página 1
  function applySearch(value: string) {
    navigate({
      search: (prev) => ({
        ...prev,
        q: value.trim() || undefined,
        page: undefined,
      }),
      resetScroll: false,
    });
  }

  return (
    <main>
      {/* 1. Busca (só mobile) */}
      <section className="search mb-[16px] lg:hidden">
        <form
          role="search"
          className="flex items-center gap-[8px]"
          onSubmit={(event) => {
            event.preventDefault();
            applySearch(String(new FormData(event.currentTarget).get("q") ?? ""));
          }}
        >
          <div className="flex h-[45px] flex-1 items-center gap-[8px] rounded-[10px] bg-[#241612] px-[12px]">
            <Search size={22} aria-hidden="true" className="text-[#B39463]" />
            <input
              key={q ?? ""}
              name="q"
              type="search"
              defaultValue={q ?? ""}
              onChange={(event) => {
                // Campo apagado: remove o filtro
                if (!event.target.value && q) applySearch("");
              }}
              placeholder="Explorar coleções"
              aria-label="Buscar NFTs"
              className="w-full bg-transparent text-[14px] font-bold text-[#F5F1EB] placeholder:text-[#B39463] focus:outline-none"
            />
          </div>
          <button
            type="button"
            aria-label="Abrir filtros"
            className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#D28A4C]/45 to-[#D28A4C] text-[#140D0A]"
          >
            <SlidersHorizontal size={22} aria-hidden="true" />
          </button>
        </form>
      </section>

      {/* 2. Banner mobile */}
      <section
        aria-label="Destaque"
        className="relative isolate flex min-h-[190px] items-center gap-[8px] overflow-hidden rounded-[30px] bg-gradient-to-br from-[#D28A4C]/20 to-[#D28A4C]/10 p-[16px] pb-[28px] lg:hidden"
      >
        {/* Círculos de fundo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[31px] -left-[80px] -z-10 h-[248px] w-[248px] rounded-full bg-gradient-to-b from-[#DD9A5F]/40 to-[#D28A4C]/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[10px] left-[73px] -z-10 h-[248px] w-[248px] rounded-full bg-gradient-to-b from-[#DD9A5F]/35 to-transparent"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
          <p className="text-[12px] leading-[16px] font-medium text-[#F5F1EB]">
            Bem-vindo à Kurio
          </p>
          <h2 className="text-[18px] leading-[29px] font-bold text-[#F5F1EB] uppercase">
            Seja dono da cultura digital
          </h2>
          <p className="text-[12px] leading-[18px] text-[#CFB28C]">
            Descubra NFTs selecionados de criadores do mundo todo.
          </p>
          <button
            type="button"
            className="mt-[2px] flex items-center gap-[8px] self-start text-[12px] leading-[14px] font-bold text-[#E89B55]"
          >
            EXPLORAR
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="relative h-[146px] w-[138px] shrink-0">
          <img
            src={heroImage}
            alt="Macaco de óculos redondos e jaqueta verde, arte digital em destaque"
            className="h-[138px] w-[138px] rounded-[16px] object-cover"
          />
          <img
            src="/nfts/sage-nomad-009.png"
            alt=""
            className="absolute bottom-0 left-[14px] h-[58px] w-[58px] rounded-[16px] object-cover"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-[8px] left-1/2 flex -translate-x-1/2 gap-[6px]"
        >
          <span className="h-[7px] w-[7px] rounded-full bg-[#D28A4C]" />
          <span className="h-[7px] w-[7px] rounded-full bg-[#D28A4C]" />
          <span className="h-[7px] w-[7px] rounded-full bg-[#D28A4C]" />
        </div>
      </section>

      {/* 3. Banner desktop */}
      <section className="home-hero relative hidden min-h-[450px] items-center pb-[40px] justify-between gap-[40px] pl-[40px] lg:flex xl:gap-[110px]">
        <div className="flex min-w-0 max-w-[600px] flex-1 flex-col items-end gap-[44px]">
          <div className="flex w-full flex-col gap-[32px]">
            <div className="flex flex-col gap-[4px]">
              <div className="flex flex-col gap-[8px]">
                <p className="text-[14px] leading-[16px] font-medium tracking-[0.1em]">
                  Bem-vindo à Kurio
                </p>
                <h1 className="text-[32px] leading-[52px] font-bold uppercase text-[#F5F1EB] xl:text-[43px] xl:leading-[70px]">
                  Seja dono do futuro da arte digital
                </h1>
              </div>
              <p className="max-w-[557px] text-[14px] leading-[24px] text-[#CFB28C]">
                Descubra NFTs selecionados de criadores emergentes e
                consagrados. Colecione arte digital rara, apoie artistas e tenha
                uma parte da cultura da internet.
              </p>
            </div>

            <button
              type="button"
              className="flex h-[40px] w-[140px] items-center justify-center rounded-[6px] bg-[#D28A4C] py-[10px] pr-[36px] pl-[28px] text-[16px] font-bold text-[#140D0A]"
            >
              EXPLORAR
            </button>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-[8px] left-1/2 flex -translate-x-1/2 gap-[8px]"
          >
            <span className="h-[8px] w-[8px] rounded-full bg-[#D28A4C]" />
            <span className="h-[8px] w-[8px] rounded-full bg-[#D28A4C]" />
            <span className="h-[8px] w-[8px] rounded-full bg-[#D28A4C]" />
          </div>
        </div>

        <img
          src={heroImage}
          alt="Macaco de óculos redondos e jaqueta verde, arte digital em destaque"
          className="aspect-square h-auto w-[45%] max-w-[450px] shrink-0 rounded-[24px] object-cover"
        />
      </section>

      {/* Abas (só mobile). Marcam a aba na URL; o filtro dos dados vem depois */}
      <nav aria-label="Abas do catálogo" className="mt-[16px] lg:hidden">
        <ul className="flex justify-between gap-[4px] pr-[16px] whitespace-nowrap">
          {tabs.map(({ value, label }) => {
            const selected = tab === value;
            return (
              <li key={label}>
                <Link
                  to="/"
                  search={(prev) => ({ ...prev, tab: value, page: undefined })}
                  resetScroll={false}
                  aria-current={selected ? "page" : undefined}
                  className={`block border-b-2 pb-[4px] text-[14px] leading-[16px] ${
                    selected
                      ? "border-[#D28A4C] font-bold text-[#E89B55]"
                      : "border-transparent text-[#F5F1EB]"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* 4. Catálogo */}
      <div className="mt-[16px] lg:mt-[48px] lg:flex lg:items-start lg:gap-[48px]">
        <div className="hidden lg:flex lg:flex-col lg:gap-[24px]">
          <FiltersSidebar />
          <FeaturedNft />
        </div>

        <section aria-label="Catálogo de NFTs" className="min-w-0 flex-1">
          <div className="hidden lg:mb-[32px] lg:block">
            <CatalogToolbar />
          </div>
          {isPending && <p role="status">Carregando NFTs...</p>}
          {isError && <p role="alert">Não foi possível carregar os NFTs.</p>}
          {data?.items.length === 0 && (
            <p role="status">Nenhum NFT encontrado.</p>
          )}
          {data && (
            <ul className="grid grid-cols-2 gap-x-[16px] gap-y-[24px] lg:grid-cols-3 lg:gap-x-[24px] lg:gap-y-[72px]">
              {data.items.map((nft) => (
                <li
                  key={nft.id}
                  className="group flex min-w-0 flex-col gap-[8px] even:translate-y-[32px] lg:gap-[12px] lg:bg-transparent lg:p-0 lg:even:translate-y-0"
                >
                  {/* Moldura do card: gradiente no mobile, fundo escuro no desktop */}
                  <div className="rounded-[20px] bg-gradient-to-br from-[#241612] to-[#2F1D15] px-[4px] pt-[12px] pb-[20px] group-even:pt-[20px] group-even:pb-[12px] lg:aspect-[258/300] lg:rounded-none lg:bg-[#241612] lg:px-[4px] lg:pt-[24px] lg:pb-0 lg:group-even:px-[4px] lg:group-even:pt-[24px] lg:group-even:pb-0">
                    <img
                      src={nft.image}
                      alt={nft.name}
                      className="aspect-square w-full rounded-[16px] object-cover lg:aspect-square lg:rounded-[15px]"
                    />
                  </div>
                  <p className="pl-[8px] text-[15px] leading-[20px] text-[#F5F1EB] lg:pl-0 lg:text-[16px] lg:leading-[16px]">
                    {nft.name}
                  </p>
                  <p className="-mt-[8px] pl-[8px] text-[16px] leading-[16px] font-bold text-[#E89B55] lg:mt-0 lg:pl-0 lg:text-[18px]">
                    {nft.price} ETH
                    {nft.previousPrice && (
                      <span className="ml-[12px] font-normal text-[#B39463]">
                        <span className="sr-only">preço anterior </span>
                        {nft.previousPrice} ETH
                      </span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          )}
          {data && data.total > 0 && (
            <Pagination page={page} totalPages={Math.ceil(data.total / data.limit)} />
          )}
        </section>
      </div>
      {/* Seções de tela grande: escondidas no celular */}
      <div className="hidden md:block">
        <PromoCards />
        <MintDiary />
        <SiteFooter />
      </div>
      {/* 5. Menu inferior (só mobile) */}
      <MobileTabBar />
    </main>
  );
}