import { useState, useEffect } from "react";
import {
  fetchInventoryApi,
  fetchInventoryByIdApi,
  fetchInventoryMovementsApi,
  FetchInventoryParams,
  FetchMovementsParams,
  InventoryItem,
  InventoryMeta,
  InventoryDetail,
  InventoryMovementItem,
  InventoryMovementsMeta,
} from "@/api/buyer/inventory.api";

interface InventoryState {
  items: InventoryItem[];
  meta: InventoryMeta | null;
  loading: boolean;
  error: string | null;
}
interface InventoryDetailState {
  detail: InventoryDetail | null;
  loading: boolean;
  error: string | null;
}

export const useInventory = (params?: FetchInventoryParams) => {
  const [state, setState] = useState<InventoryState>({
    items: [],
    meta: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    setState((s) => ({ ...s, loading: true }));
    fetchInventoryApi(params)
      .then(({ items, ...rest }) =>
        setState({ items, meta: rest, loading: false, error: null }),
      )
      .catch((e) =>
        setState((s) => ({ ...s, loading: false, error: e.message })),
      );
  }, [params?.page, params?.status]);

  return state;
};
export const useInventoryDetail = (id: string) => {
  const [state, setState] = useState<InventoryDetailState>({
    detail: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!id) return;
    setState((s) => ({ ...s, loading: true }));
    fetchInventoryByIdApi(id)
      .then((detail) => setState({ detail, loading: false, error: null }))
      .catch((e) =>
        setState((s) => ({ ...s, loading: false, error: e.message })),
      );
  }, [id]);

  return state;
};

interface InventoryMovementsState {
  movements: InventoryMovementItem[];
  meta: InventoryMovementsMeta | null;
  loading: boolean;
  error: string | null;
}

export const useInventoryMovements = (
  bookingId: string,
  params?: FetchMovementsParams,
) => {
  const [state, setState] = useState<InventoryMovementsState>({
    movements: [],
    meta: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!bookingId) return;
    let cancelled = false;
    setState((s) => ({ ...s, loading: true }));
    fetchInventoryMovementsApi(bookingId, params)
      .then(({ movements, bookingId: _bId, ...meta }) => {
        if (!cancelled)
          setState({ movements, meta, loading: false, error: null });
      })
      .catch((e) => {
        if (!cancelled)
          setState((s) => ({ ...s, loading: false, error: e.message }));
      });
    return () => {
      cancelled = true;
    };
  }, [bookingId, params?.page]);

  return state;
};
