const posts = [
  {
    date: "12 de setembro | Leitura de 6 min",
    title: "Como funciona a propriedade de NFTs",
    text: "Aprenda a colecionar, negociar e verificar ativos digitais.",
    image: "/nfts/sage-nomad-009.png",
  },
  {
    date: "13 de setembro | Leitura de 2 min",
    title: "10 artistas digitais para acompanhar",
    text: "Conheça criadores que moldam a cultura digital.",
    image: "/nfts/cosmic-bloom-118.png",
  },
  {
    date: "15 de setembro | Leitura de 3 min",
    title: "Raridade, atributos e procedência",
    text: "Entenda raridade, procedência, direitos autorais e utilidade.",
    image: "/nfts/ivory-baron-088.png",
  },
  {
    date: "15 de setembro | Leitura de 2 min",
    title: "Como proteger sua carteira",
    text: "Proteja sua carteira, seus ativos e sua identidade.",
    image: "/nfts/golden-beat-207.png",
  },
];

export function MintDiary() {
  return (
    <section aria-labelledby="diario-titulo" className="mt-[96px]">
      <div className="flex flex-col items-center gap-[12px] text-center">
        <h2 id="diario-titulo" className="text-[28px] leading-[37px] font-bold text-[#F5F1EB]">
          Diário da Cunhagem
        </h2>
        <p className="text-[14px] leading-[18px] text-[#CFB28C]">
          Histórias, guias e insights para colecionadores sobre o universo da propriedade digital.
        </p>
      </div>

      <ul className="mt-[40px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((post) => (
          <li key={post.title} className="overflow-hidden rounded-[8px] bg-[#241612]">
            <img src={post.image} alt="" className="h-[195px] w-full object-cover" />
            <div className="flex flex-col gap-[8px] px-[16px] pt-[12px] pb-[16px]">
              <p className="text-[12px] leading-[16px] font-medium text-[#CFB28C]">{post.date}</p>
              <h3 className="text-[16px] leading-[21px] font-bold text-[#F5F1EB]">{post.title}</h3>
              <p className="text-[12px] leading-[16px] font-medium text-[#CFB28C]">{post.text}</p>
              <span className="text-[12px] leading-[14px] font-bold text-[#E89B55]">Ler mais →</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}