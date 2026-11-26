import { http, HttpResponse } from "msw";
import { nfts } from "./data/nfts";

export const handlers = [
  http.get("/api/nfts", ({ request }) => {
    const url = new URL(request.url);
    const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
    const limit = Math.max(1, Number(url.searchParams.get("limit")) || 9);
    const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();

    const filtered = q
      ? nfts.filter((nft) => nft.name.toLowerCase().includes(q))
      : nfts;

    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit);

    return HttpResponse.json({
      items,
      total: filtered.length,
      page,
      limit,
    });
  }),
];