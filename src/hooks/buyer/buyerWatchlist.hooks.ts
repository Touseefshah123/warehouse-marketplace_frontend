import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchWatchlistApi, FetchWatchlistParams } from "@/api/buyer/watchList.api";

export const watchlistKeys = {
    all: ["watchlist"] as const,
    lists: () => [...watchlistKeys.all, "list"] as const,
    list: (params: FetchWatchlistParams) => [...watchlistKeys.lists(), params] as const,
};

export const useWatchlist = (params: FetchWatchlistParams = {}) =>
    useQuery({
        queryKey: watchlistKeys.list(params),
        queryFn: () => fetchWatchlistApi(params),
        placeholderData: keepPreviousData,
    });
