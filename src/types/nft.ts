export type Nft = {
  id: string;
  name: string;
  image: string;
  /** Preço em ETH, sempre como texto, ex.: "1.19" */
  price: string;
  /** Preço antigo em ETH (aparece riscado no card). Nem todo NFT tem. */
  previousPrice?: string;
  collection: string;
  network: "Ethereum" | "Polygon" | "Solana";
  /** Quantas edições ainda estão disponíveis (número inteiro) */
  availableEditions: number;
  rare: boolean;
  /** Sobe a cada atualização; usado para ignorar eventos antigos do Socket.IO */
  version: number;
};