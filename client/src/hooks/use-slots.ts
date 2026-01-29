import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertSlot, type Slot } from "@shared/schema";

export function useSlots(params?: { limit?: number; featured?: boolean }) {
  const queryKey = params ? [api.slots.list.path, params] : [api.slots.list.path];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      const url = new URL(api.slots.list.path, window.location.origin);
      if (params?.limit) url.searchParams.set("limit", String(params.limit));
      if (params?.featured !== undefined) url.searchParams.set("featured", String(params.featured));
      
      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch slots");
      return api.slots.list.responses[200].parse(await res.json());
    },
  });
}

export function useSlot(slug: string) {
  return useQuery({
    queryKey: [api.slots.getBySlug.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.slots.getBySlug.path, { slug });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch slot");
      return api.slots.getBySlug.responses[200].parse(await res.json());
    },
  });
}

export function useCreateSlot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertSlot) => {
      const res = await fetch(api.slots.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.slots.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create slot");
      }
      return api.slots.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.slots.list.path] }),
  });
}

export function useUpdateSlot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertSlot>) => {
      const url = buildUrl(api.slots.update.path, { id });
      const res = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
        credentials: "include",
      });
      
      if (!res.ok) throw new Error("Failed to update slot");
      return api.slots.update.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.slots.list.path] }),
  });
}

export function useDeleteSlot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.slots.delete.path, { id });
      const res = await fetch(url, { method: "DELETE", credentials: "include" });
      if (!res.ok) throw new Error("Failed to delete slot");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.slots.list.path] }),
  });
}
