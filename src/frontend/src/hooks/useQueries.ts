import { useQuery } from "@tanstack/react-query";
import type { Category, FoodItem, Restaurant } from "../backend.d";
import { useActor } from "./useActor";

export function useCategories() {
  const { actor, isFetching } = useActor();
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeaturedMenuItems() {
  const { actor, isFetching } = useActor();
  return useQuery<FoodItem[]>({
    queryKey: ["featuredMenuItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedMenuItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeaturedRestaurants() {
  const { actor, isFetching } = useActor();
  return useQuery<Restaurant[]>({
    queryKey: ["featuredRestaurants"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedRestaurants();
    },
    enabled: !!actor && !isFetching,
  });
}
