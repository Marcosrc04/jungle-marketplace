export function FeaturedNft() {
  return (
    <section
      aria-labelledby="destaque-titulo"
      className="flex w-[310px] shrink-0 flex-col gap-[16px] bg-gradient-to-b from-[#D28A4C]/10 to-[#D28A4C]/[0.03] pt-[24px] pb-[4px]"
    >
      <div className="flex flex-col items-center gap-[16px] px-[20px] text-center">
        <h2
          id="destaque-titulo"
          className="text-[24px] leading-[32px] font-bold text-[#E89B55]"
        >
          NFT EM DESTAQUE
        </h2>
        <p className="text-[22px] leading-[16px] font-bold text-[#F5F1EB]">
          OFERTA LIMITADA
        </p>
      </div>
      <img
        src="/nfts/sage-nomad-009.png"
        alt="Sage Nomad #009, gorila de chapéu e capuz roxo"
        className="h-[368px] w-full rounded-[22px] object-cover"
      />
    </section>
  );
}