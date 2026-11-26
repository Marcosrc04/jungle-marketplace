const collections = [
  { name: "Arte digital", count: 33, active: true },
  { name: "Fotografia", count: 12 },
  { name: "Música", count: 65 },
  { name: "Arte 3D", count: 39 },
  { name: "Colecionáveis", count: 23 },
  { name: "Generativa", count: 17 },
  { name: "Jogos", count: 19 },
  { name: "Assinaturas", count: 13 },
  { name: "Utilidade", count: 18 },
];

const networks = [
  { name: "Ethereum", count: 119 },
  { name: "Polygon", count: 78 },
  { name: "Solana", count: 86 },
];

export function FiltersSidebar() {
  return (
    <aside
      aria-label="Filtros"
      className="flex w-[310px] shrink-0 flex-col gap-[40px] bg-[#241612] p-[20px]"
    >
      <section aria-labelledby="filtro-colecoes" className="flex flex-col gap-[12px]">
        <h2 id="filtro-colecoes" className="text-[18px] leading-[16px] font-bold text-[#F5F1EB]">
          Coleções
        </h2>
        <ul className="px-[12px]">
          {collections.map((c) => (
            <li key={c.name}>
              <button
                type="button"
                aria-pressed={c.active ?? false}
                className={`flex h-[40px] w-full items-center justify-between text-[15px] ${
                  c.active ? "font-bold text-[#E89B55]" : "text-[#CFB28C]"
                }`}
              >
                <span>{c.name}</span>
                <span className="font-bold">({c.count})</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="filtro-preco" className="flex flex-col gap-[12px]">
        <h2 id="filtro-preco" className="text-[18px] leading-[16px] font-bold text-[#F5F1EB]">
          Faixa de preço
        </h2>
        <div className="flex flex-col gap-[12px] pl-[12px]">
          <div aria-hidden="true" className="relative flex h-[21px] items-center">
            <span className="h-[15px] w-[15px] rounded-full border-[3px] border-[#140D0A] bg-[#D28A4C]" />
            <span className="h-[4px] flex-1 bg-[#D28A4C]" />
            <span className="h-[15px] w-[15px] rounded-full border-[3px] border-[#140D0A] bg-[#D28A4C]" />
          </div>
          <div className="flex items-center gap-[10px]">
            <p className="flex-1 text-[15px] leading-[20px] text-[#F5F1EB]">
              Preço: 0,02 - 12,30 ETH
            </p>
          </div>
          <button
            type="button"
            className="h-[36px] w-[92px] rounded-[6px] bg-[#D28A4C] text-[16px] font-bold text-[#140D0A]"
          >
            Aplicar
          </button>
        </div>
      </section>

      <section aria-labelledby="filtro-rede" className="flex flex-col gap-[12px]">
        <h2 id="filtro-rede" className="text-[18px] leading-[16px] font-bold text-[#F5F1EB]">
          Rede
        </h2>
        <ul className="pl-[12px]">
          {networks.map((n) => (
            <li key={n.name}>
              <button
                type="button"
                aria-pressed="false"
                className="flex h-[40px] w-full items-center justify-between text-[15px] text-[#CFB28C]"
              >
                <span>{n.name}</span>
                <span>({n.count})</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}