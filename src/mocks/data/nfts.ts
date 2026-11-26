import type { Nft } from "../../types/nft";

const base: Nft[] = [
  {
    id: "nft-042",
    name: "Emerald Ape #042",
    image: "/nfts/emerald-ape-042.png",
    price: "1.19",
    collection: "Arte digital",
    network: "Ethereum",
    availableEditions: 10,
    rare: true,
    version: 1,
  },
  {
    id: "nft-009",
    name: "Sage Nomad #009",
    image: "/nfts/sage-nomad-009.png",
    price: "1.69",
    collection: "Arte digital",
    network: "Polygon",
    availableEditions: 5,
    rare: false,
    version: 1,
  },
  {
    id: "nft-552",
    name: "Neon Vessel #552",
    image: "/nfts/neon-vessel-552.png",
    price: "1.99",
    previousPrice: "2.29",
    collection: "Fotografia",
    network: "Solana",
    availableEditions: 0,
    rare: false,
    version: 1,
  },
  {
    id: "nft-118",
    name: "Cosmic Bloom #118",
    image: "/nfts/cosmic-bloom-118.png",
    price: "1.29",
    collection: "Arte digital",
    network: "Ethereum",
    availableEditions: 8,
    rare: false,
    version: 1,
  },
  {
    id: "nft-314",
    name: "Violet Nomad #314",
    image: "/nfts/violet-nomad-314.png",
    price: "1.39",
    collection: "Música",
    network: "Polygon",
    availableEditions: 3,
    rare: false,
    version: 1,
  },
  {
    id: "nft-088",
    name: "Ivory Baron #088",
    image: "/nfts/ivory-baron-088.png",
    price: "1.79",
    collection: "Fotografia",
    network: "Ethereum",
    availableEditions: 12,
    rare: true,
    version: 1,
  },
  {
    id: "nft-207",
    name: "Golden Beat #207",
    image: "/nfts/golden-beat-207.png",
    price: "0.99",
    collection: "Música",
    network: "Solana",
    availableEditions: 20,
    rare: false,
    version: 1,
  },
  {
    id: "nft-310",
    name: "Amber Echo #310",
    image: "/nfts/golden-beat-207.png",
    price: "1.09",
    collection: "Colecionáveis",
    network: "Ethereum",
    availableEditions: 6,
    rare: false,
    version: 1,
  },
  {
    id: "nft-160",
    name: "Golden Signal #160",
    image: "/nfts/golden-signal-160.png",
    price: "0.39",
    collection: "Generativa",
    network: "Polygon",
    availableEditions: 1,
    rare: false,
    version: 1,
  },
];

const collections = [
  "Arte digital",
  "Fotografia",
  "Música",
  "Arte 3D",
  "Colecionáveis",
  "Generativa",
  "Jogos",
  "Assinaturas",
  "Utilidade",
];

const networks: Nft["network"][] = ["Ethereum", "Polygon", "Solana"];

// Preços como texto decimal, nunca como número
const prices = ["0.45", "0.75", "1.05", "1.55", "2.10", "0.02", "3.40", "12.30"];

// 15 NFTs extras, sempre iguais (sem sorteio), para testar filtros e paginação
const extras: Nft[] = Array.from({ length: 15 }, (_, i) => {
  const source = base[i % base.length];
  const number = 400 + i * 7;
  return {
    id: `nft-${number}`,
    name: `${source.name.split(" #")[0]} #${number}`,
    image: source.image,
    price: prices[i % prices.length],
    collection: collections[(i + 2) % collections.length],
    network: networks[i % networks.length],
    availableEditions: (i * 3) % 11,
    rare: i % 4 === 0,
    version: 1,
  };
});

export const nfts: Nft[] = [...base, ...extras];