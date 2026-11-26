import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchNfts, type NftListParams } from "./nfts";

export function useNfts(params: NftListParams) {
  return useQuery({
    queryKey: ["nfts", params],
    queryFn: () => fetchNfts(params),
    placeholderData: keepPreviousData,
  });
}