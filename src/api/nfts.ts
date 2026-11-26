import axios from "axios";
import type { Nft } from "../types/nft";

export const http = axios.create({
  baseURL: "/api",
});

export type NftListParams = {
  page: number;
  limit: number;
  q?: string;
};

export type NftListResponse = {
  items: Nft[];
  total: number;
  page: number;
  limit: number;
};

export async function fetchNfts(
  params: NftListParams,
): Promise<NftListResponse> {
  const response = await http.get<NftListResponse>("/nfts", { params });
  return response.data;
}