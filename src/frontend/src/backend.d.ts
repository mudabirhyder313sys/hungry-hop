import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FoodItem {
    id: bigint;
    categoryId: bigint;
    name: string;
    description: string;
    priceRange: string;
    restaurantId: bigint;
    isFeatured: boolean;
}
export interface Restaurant {
    id: bigint;
    name: string;
    cuisineType: string;
    description: string;
    deliveryTime: bigint;
    isFeatured: boolean;
    rating: number;
}
export interface Category {
    id: bigint;
    icon: string;
    name: string;
    description: string;
}
export interface backendInterface {
    getCategories(): Promise<Array<Category>>;
    getFeaturedMenuItems(): Promise<Array<FoodItem>>;
    getFeaturedRestaurants(): Promise<Array<Restaurant>>;
    getMenuItems(): Promise<Array<FoodItem>>;
    getMenuItemsByCategory(categoryId: bigint): Promise<Array<FoodItem>>;
    getMenuItemsByRestaurant(restaurantId: bigint): Promise<Array<FoodItem>>;
    getRestaurants(): Promise<Array<Restaurant>>;
}
