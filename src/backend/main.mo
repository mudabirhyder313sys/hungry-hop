import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type Category = {
    id : Nat;
    name : Text;
    icon : Text;
    description : Text;
  };

  type FoodItem = {
    id : Nat;
    name : Text;
    categoryId : Nat;
    priceRange : Text;
    description : Text;
    restaurantId : Nat;
    isFeatured : Bool;
  };

  type Restaurant = {
    id : Nat;
    name : Text;
    cuisineType : Text;
    rating : Float;
    deliveryTime : Nat;
    description : Text;
    isFeatured : Bool;
  };

  module Category {
    public func compare(category1 : Category, category2 : Category) : Order.Order {
      Text.compare(category1.name, category2.name);
    };
  };

  module FoodItem {
    public func compare(food1 : FoodItem, food2 : FoodItem) : Order.Order {
      Text.compare(food1.name, food2.name);
    };
  };

  module Restaurant {
    public func compare(restaurant1 : Restaurant, restaurant2 : Restaurant) : Order.Order {
      if (restaurant1.rating == restaurant2.rating) {
        #equal;
      } else if (restaurant1.rating < restaurant2.rating) {
        #less;
      } else { #greater };
    };
  };

  let categories = Map.fromIter<Nat, Category>(
    [
      (1, { id = 1; name = "Soups"; icon = "🥣"; description = "Warm and delicious soups" }),
      (2, {
        id = 2;
        name = "Starters/Tandoori";
        icon = "🍢";
        description = "Appetizing starters and tandoori dishes";
      }),
      (3, {
        id = 3;
        name = "Kashmiri Wazwan";
        icon = "🍖";
        description = "Authentic Kashmiri Wazwan dishes";
      }),
      (4, { id = 4; name = "Breads"; icon = "🍞"; description = "Freshly baked breads" }),
      (5, { id = 5; name = "Rice & Meals"; icon = "🍚"; description = "Rice and meal combinations" }),
      (6, { id = 6; name = "Vegetarian"; icon = "🥗"; description = "Delicious vegetarian dishes" }),
      (7, { id = 7; name = "Platters"; icon = "🍽️"; description = "Platter combos" }),
      (8, { id = 8; name = "Drinks"; icon = "🥤"; description = "Refreshing drinks" }),
    ].values(),
  );

  let restaurants = Map.fromIter<Nat, Restaurant>(
    [
      (1, {
        id = 1;
        name = "Stream Restaurant";
        cuisineType = "Kashmiri Wazwan";
        rating = 4.5;
        deliveryTime = 45;
        description = "Authentic Kashmiri Wazwan in the heart of Srinagar";
        isFeatured = true;
      }),
      (2, {
        id = 2;
        name = "Shamyana Restaurant";
        cuisineType = "Kashmiri Cuisine";
        rating = 4.3;
        deliveryTime = 35;
        description = "Traditional Kashmiri cuisine with a modern twist";
        isFeatured = true;
      }),
      (3, {
        id = 3;
        name = "Amigos Restaurant";
        cuisineType = "Fast Food";
        rating = 4.0;
        deliveryTime = 25;
        description = "Delicious fast food and snacks";
        isFeatured = false;
      }),
      (4, {
        id = 4;
        name = "Parsa's Restaurant";
        cuisineType = "Kashmiri/Multi-cuisine";
        rating = 4.2;
        deliveryTime = 30;
        description = "Kashmiri and international cuisine under one roof";
        isFeatured = true;
      }),
    ].values(),
  );

  let foodItems = Map.fromIter<Nat, FoodItem>(
    [
      (1, {
        id = 1;
        name = "Rogan Josh";
        categoryId = 3;
        priceRange = "INR 1200-1500";
        description = "Traditional Kashmiri lamb curry";
        restaurantId = 1;
        isFeatured = true;
      }),
      (2, { id = 2; name = "Chicken Biryani"; categoryId = 5; priceRange = "INR 350-400"; description = "Aromatic chicken and rice"; restaurantId = 2; isFeatured = true }),
      (3, {
        id = 3;
        name = "Paneer Butter Masala";
        categoryId = 6;
        priceRange = "INR 300-350";
        description = "Rich and creamy paneer curry";
        restaurantId = 4;
        isFeatured = true;
      }),
      (4, {
        id = 4;
        name = "Chicken Tikka";
        categoryId = 2;
        priceRange = "INR 250-300";
        description = "Spiced grilled chicken";
        restaurantId = 3;
        isFeatured = true;
      }),
      (5, { id = 5; name = "Goshtaba"; categoryId = 3; priceRange = "INR 800-1000"; description = "Flavorful mutton meatballs"; restaurantId = 1; isFeatured = false }),
      (6, { id = 6; name = "Vegetable Biryani"; categoryId = 5; priceRange = "INR 300-350"; description = "Biryani with fresh vegetables"; restaurantId = 4; isFeatured = false }),
      (7, { id = 7; name = "Tandoori Naan"; categoryId = 4; priceRange = "INR 60-80"; description = "Freshly baked naan bread"; restaurantId = 3; isFeatured = false }),
      (8, { id = 8; name = "Chicken Kanti"; categoryId = 2; priceRange = "INR 320-350"; description = "Tender chicken cooked in spices"; restaurantId = 2; isFeatured = false }),
      (9, {
        id = 9;
        name = "Vegetable Soup";
        categoryId = 1;
        priceRange = "INR 100-120";
        description = "Warm and nutritious soup";
        restaurantId = 4;
        isFeatured = false;
      }),
      (10, { id = 10; name = "Kashmiri Phirni"; categoryId = 6; priceRange = "INR 150-180"; description = "Traditional dessert"; restaurantId = 1; isFeatured = false }),
    ].values(),
  );

  public query ({ caller }) func getCategories() : async [Category] {
    categories.values().toArray().sort();
  };

  public query ({ caller }) func getRestaurants() : async [Restaurant] {
    restaurants.values().toArray().sort();
  };

  public query ({ caller }) func getFeaturedRestaurants() : async [Restaurant] {
    restaurants.values().filter(func(r) { r.isFeatured }).toArray().sort();
  };

  public query ({ caller }) func getMenuItems() : async [FoodItem] {
    foodItems.values().toArray().sort();
  };

  public query ({ caller }) func getMenuItemsByCategory(categoryId : Nat) : async [FoodItem] {
    foodItems.values().filter(func(item) { item.categoryId == categoryId }).toArray().sort();
  };

  public query ({ caller }) func getMenuItemsByRestaurant(restaurantId : Nat) : async [FoodItem] {
    foodItems.values().filter(func(item) { item.restaurantId == restaurantId }).toArray().sort();
  };

  public query ({ caller }) func getFeaturedMenuItems() : async [FoodItem] {
    foodItems.values().filter(func(item) { item.isFeatured }).toArray().sort();
  };
};
