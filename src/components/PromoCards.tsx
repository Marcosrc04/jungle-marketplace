import { ArrowRight } from "lucide-react";

const promos = [
  {
    id: "genesis",
    title: "Lançamentos gênesis de edição limitada",
    text: "Colecione edições escassas diretamente dos criadores antes da revelação pública.",
    image: "/nfts/emerald-ape-042.png",
    alt: "Macaco de óculos e jaqueta verde",
  },
  {
    id: "curated",
    title: "Arte digital selecionada e muito mais",
    text: "Explore novos artistas, coleções verificadas e obras digitais que definem a cultura.",
    image: "/nfts/neon-vessel-552.png",
    alt: "Gorila escuro de suéter verde",
  },
];

export function PromoCards() {
  return (
    <section
      aria-label="Promoções"
      className="mt-[96px] grid grid-cols-1 gap-[28px] lg:grid-cols-2"
    >
      {promos.map((promo) => (
        <article
          key={promo.id}
          className="relative flex min-h-[250px] items-stretch overflow-hidden rounded-[8px] bg-[#241612]"
        >
          <img
            src={promo.image}
            alt={promo.alt}
            className="hidden w-[45%] rounded-[18px] object-cover sm:block"
          />
          <div className="flex flex-1 flex-col items-end gap-[12px] p-[24px] text-right sm:pt-[37px]">
            <h3 className="max-w-[206px] text-[18px] leading-[24px] font-bold text-[#F5F1EB]">
              {promo.title}
            </h3>
            <p className="max-w-[263px] text-[14px] leading-[24px] text-[#CFB28C]">
              {promo.text}
            </p>
            <button
              type="button"
              disabled
              className="mt-auto flex h-[40px] items-center gap-[8px] rounded-[6px] bg-[#D28A4C] px-[26px] text-[14px] font-medium text-[#140D0A] disabled:cursor-not-allowed disabled:opacity-80"
            >
              Explorar
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}