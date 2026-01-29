import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertCasino, type Casino } from "@shared/schema";

export function useCasinos(params?: { limit?: number; featured?: boolean }) {
  const queryKey = params ? [api.casinos.list.path, params] : [api.casinos.list.path];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      const url = new URL(api.casinos.list.path, window.location.origin);
      if (params?.limit) url.searchParams.set("limit", String(params.limit));
      if (params?.featured !== undefined) url.searchParams.set("featured", String(params.featured));

      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch casinos");
      return api.casinos.list.responses[200].parse(await res.json());
    },
  });
}

export function useCasino(slug: string) {
  return useQuery({
    queryKey: [api.casinos.getBySlug.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.casinos.getBySlug.path, { slug });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch casino");
      return api.casinos.getBySlug.responses[200].parse(await res.json());
    },
  });
}

export function useCreateCasino() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertCasino) => {
      const res = await fetch(api.casinos.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create casino");
      return api.casinos.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.casinos.list.path] }),
  });
}

export function useUpdateCasino() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertCasino>) => {
      const url = buildUrl(api.casinos.update.path, { id });
      const res = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update casino");
      return api.casinos.update.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.casinos.list.path] }),
  });
}

export function useDeleteCasino() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.casinos.delete.path, { id });
      const res = await fetch(url, { method: "DELETE", credentials: "include" });
      if (!res.ok) throw new Error("Failed to delete casino");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.casinos.list.path] }),
  });
}
