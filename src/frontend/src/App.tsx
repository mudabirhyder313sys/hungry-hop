import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import {
  Clock,
  Facebook,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  Star,
  Twitter,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { FoodItem, Restaurant } from "./backend.d";
import {
  useCategories,
  useFeaturedMenuItems,
  useFeaturedRestaurants,
} from "./hooks/useQueries";

const DISH_IMAGES: Record<string, string> = {
  "Rogan Josh": "/assets/generated/rogan-josh.dim_400x300.jpg",
  "Mutton Rogan Josh": "/assets/generated/rogan-josh.dim_400x300.jpg",
  "Chicken Biryani": "/assets/generated/chicken-biryani.dim_400x300.jpg",
  "Chicken Tikka": "/assets/generated/chicken-tikka.dim_400x300.jpg",
  "Paneer Butter Masala":
    "/assets/generated/paneer-butter-masala.dim_400x300.jpg",
};

const GRADIENT_FALLBACKS = [
  "linear-gradient(135deg, #F57C00 0%, #F2C94C 100%)",
  "linear-gradient(135deg, #6CB344 0%, #3F8F2E 100%)",
  "linear-gradient(135deg, #e91e63 0%, #f57c00 100%)",
  "linear-gradient(135deg, #9c27b0 0%, #673ab7 100%)",
];

function getDishImage(
  name: string,
  index: number,
): { type: "img" | "gradient"; value: string } {
  const matched = Object.entries(DISH_IMAGES).find(([key]) =>
    name.toLowerCase().includes(key.toLowerCase()),
  );
  if (matched) return { type: "img", value: matched[1] };
  return {
    type: "gradient",
    value: GRADIENT_FALLBACKS[index % GRADIENT_FALLBACKS.length],
  };
}

const MOCK_RATINGS = [4.8, 4.6, 4.9, 4.7, 4.5, 4.8, 4.6, 4.9];

const FEATURES = [
  {
    icon: "🚀",
    title: "Lightning Fast Delivery",
    desc: "Get your food in under 30 minutes",
  },
  {
    icon: "🍽️",
    title: "Authentic Kashmiri Cuisine",
    desc: "Traditional Wazwan & local favorites",
  },
  {
    icon: "💳",
    title: "Easy UPI Payments",
    desc: "Google Pay, Paytm, PhonePe accepted",
  },
  {
    icon: "⭐",
    title: "Top-Rated Restaurants",
    desc: "Curated from Srinagar's best",
  },
];

const NAV_LINKS = ["Home", "Restaurants", "Cuisines", "How it Works", "Offers"];

const CONFETTI_DOTS = [
  { top: "10%", left: "5%", color: "#F57C00", size: 20 },
  { top: "20%", left: "90%", color: "#F2C94C", size: 32 },
  { top: "70%", left: "8%", color: "#6CB344", size: 44 },
  { top: "80%", left: "85%", color: "#F57C00", size: 26 },
  { top: "40%", left: "95%", color: "#6CB344", size: 38 },
  { top: "50%", left: "2%", color: "#F2C94C", size: 22 },
];

const UPI_METHODS = [
  { name: "Google Pay", color: "#4285F4" },
  { name: "Paytm", color: "#002970" },
  { name: "PhonePe", color: "#5F259F" },
];

const STATS = [
  ["50+", "Restaurants"],
  ["200+", "Dishes"],
  ["30min", "Avg Delivery"],
] as const;

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function DishCard({
  item,
  index,
  onAddToCart,
}: { item: FoodItem; index: number; onAddToCart: () => void }) {
  const [liked, setLiked] = useState(false);
  const img = getDishImage(item.name, index);
  const rating = MOCK_RATINGS[index % MOCK_RATINGS.length];

  return (
    <div
      className="card-hover bg-white rounded-2xl overflow-hidden shadow-card border border-gray-100"
      data-ocid={`dishes.item.${index + 1}`}
    >
      <div className="relative overflow-hidden h-48">
        {img.type === "img" ? (
          <img
            src={img.value}
            alt={item.name}
            className="card-image w-full h-full object-cover"
          />
        ) : (
          <div
            className="card-image w-full h-full"
            style={{ background: img.value }}
          />
        )}
        <button
          type="button"
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-1.5 transition-transform hover:scale-110"
          onClick={() => setLiked((v) => !v)}
          aria-label="Like dish"
          data-ocid={`dishes.toggle.${index + 1}`}
        >
          <Heart
            className={`w-4 h-4 ${liked ? "fill-red-500 text-red-500" : "text-gray-400"}`}
          />
        </button>
        <div className="absolute bottom-3 left-3">
          <Badge className="bg-white/90 text-gray-700 text-xs font-semibold backdrop-blur-sm">
            ₹{item.priceRange}
          </Badge>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-base leading-tight mb-1 line-clamp-1">
          {item.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold text-gray-700">
              {rating}
            </span>
          </div>
          <button
            type="button"
            className="bg-brand-orange text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-orange-600 hover:shadow-orange transition-all hover:-translate-y-0.5"
            onClick={() => {
              onAddToCart();
              toast.success(`${item.name} added to cart! 🛒`);
            }}
            data-ocid={`dishes.primary_button.${index + 1}`}
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}

function RestaurantCard({
  restaurant,
  index,
}: { restaurant: Restaurant; index: number }) {
  return (
    <div
      className="card-hover bg-white rounded-2xl overflow-hidden shadow-card border border-gray-100"
      data-ocid={`restaurants.item.${index + 1}`}
    >
      <div
        className="h-36 flex items-center justify-center text-5xl"
        style={{
          background: GRADIENT_FALLBACKS[index % GRADIENT_FALLBACKS.length],
        }}
      >
        🍽️
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-gray-900 text-base leading-tight">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-1 ml-2 shrink-0">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold">
              {restaurant.rating.toFixed(1)}
            </span>
          </div>
        </div>
        <p className="text-xs text-gray-500 mb-1">{restaurant.cuisineType}</p>
        <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
          <Clock className="w-3 h-3" />
          <span>{Number(restaurant.deliveryTime)} min delivery</span>
        </div>
        <button
          type="button"
          className="w-full border-2 border-brand-orange text-brand-orange font-bold text-sm py-2 rounded-full hover:bg-brand-orange hover:text-white transition-all"
          data-ocid={`restaurants.primary_button.${index + 1}`}
        >
          View Menu
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const categoriesQuery = useCategories();
  const dishesQuery = useFeaturedMenuItems();
  const restaurantsQuery = useFeaturedRestaurants();

  const categoriesReveal = useScrollReveal();
  const dishesReveal = useScrollReveal();
  const restaurantsReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const addToCart = () => setCartCount((c) => c + 1);

  return (
    <div className="min-h-screen bg-background font-poppins">
      <Toaster position="top-right" />

      {/* ── NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2" data-ocid="nav.link">
            <img
              src="/assets/generated/hungry-hop-logo-transparent.dim_400x200.png"
              alt="Hungry Hop"
              className="h-10 w-auto"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="/"
                className="text-sm font-medium text-gray-700 hover:text-brand-orange transition-colors"
                data-ocid="nav.link"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Quick Order + Cart */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="hidden md:flex items-center gap-2 bg-brand-yellow text-gray-900 font-bold text-sm px-5 py-2.5 rounded-full hover:shadow-orange hover:-translate-y-0.5 transition-all"
              data-ocid="nav.primary_button"
              onClick={() => toast.success("Quick Order coming soon! 🐰")}
            >
              🐰 Quick Order
            </button>
            <button
              type="button"
              className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Cart"
              data-ocid="nav.button"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden p-2 rounded-full hover:bg-gray-100"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3"
              data-ocid="nav.panel"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  type="button"
                  className="text-sm font-semibold text-gray-700 hover:text-brand-orange py-2 transition-colors text-left"
                  onClick={() => setMobileMenuOpen(false)}
                  data-ocid="nav.link"
                >
                  {link}
                </button>
              ))}
              <button
                type="button"
                className="flex items-center justify-center gap-2 bg-brand-yellow text-gray-900 font-bold text-sm px-5 py-2.5 rounded-full mt-2"
                data-ocid="nav.primary_button"
                onClick={() => toast.success("Quick Order coming soon! 🐰")}
              >
                🐰 Quick Order
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO SECTION ── */}
      <section
        className="relative overflow-hidden pt-16"
        style={{
          background:
            "linear-gradient(135deg, #3F8F2E 0%, #6CB344 60%, #7BC650 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 flex flex-col md:flex-row items-center gap-8 relative z-10">
          {/* Left: Text + Search */}
          <div className="flex-1 text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-brand-yellow font-bold text-sm md:text-base uppercase tracking-widest mb-3"
            >
              🐰 Hop Into Happiness, One Bite at a Time
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-black text-white leading-tight mb-4"
            >
              Hopping Delicious Food,{" "}
              <span className="text-brand-yellow">Delivered Fast!</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-green-100 text-base md:text-lg mb-8 max-w-lg mx-auto md:mx-0"
            >
              Authentic Kashmiri Wazwan, street food, and more — delivered to
              your door in Srinagar.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto md:mx-0"
            >
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search restaurants, cuisines or dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 rounded-2xl text-sm font-medium text-gray-800 bg-white outline-none shadow-lg placeholder:text-gray-400 focus:ring-2 focus:ring-brand-yellow"
                  data-ocid="hero.search_input"
                />
              </div>
              <button
                type="button"
                className="flex items-center justify-center gap-2 bg-brand-orange text-white font-bold px-6 py-3.5 rounded-2xl hover:bg-orange-600 hover:shadow-orange transition-all hover:-translate-y-0.5 shadow-lg"
                data-ocid="hero.primary_button"
                onClick={() =>
                  toast.info(`Searching for: ${searchQuery || "everything"} 🔍`)
                }
              >
                <Search className="w-4 h-4" /> Search
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-6 mt-8 justify-center md:justify-start"
            >
              {STATS.map(([num, label]) => (
                <div key={label} className="text-center">
                  <div className="text-white font-black text-xl">{num}</div>
                  <div className="text-green-200 text-xs font-medium">
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Bunny Mascot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
            className="flex-shrink-0 relative"
          >
            <img
              src="/assets/generated/bunny-mascot-transparent.dim_400x500.png"
              alt="Hungry Hop Bunny Mascot"
              className="w-64 md:w-80 animate-bounce-hop drop-shadow-2xl"
            />
          </motion.div>
        </div>

        {/* Wave Bottom */}
        <div className="wave-bottom">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <title>Wave decoration</title>
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
              fill="#FAF3E7"
            />
          </svg>
        </div>
      </section>

      {/* ── FOOD CATEGORIES ── */}
      <section className="py-16 bg-brand-cream relative overflow-hidden">
        {/* Decorative bunny silhouettes */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
          {["15%", "45%", "75%", "92%"].map((left, i) => (
            <div
              key={`bunny-${left}`}
              className="absolute text-8xl"
              style={{ left, top: `${20 + (i % 2) * 40}%` }}
            >
              🐰
            </div>
          ))}
        </div>

        <div
          ref={categoriesReveal.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
            categoriesReveal.visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              Explore by Category
            </h2>
            <p className="text-gray-500 text-base">
              From sizzling tandoor to silky Wazwan — pick your craving
            </p>
          </div>

          {categoriesQuery.isLoading ? (
            <div
              className="flex gap-6 justify-center flex-wrap"
              data-ocid="categories.loading_state"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={`skel-cat-${i + 1}`}
                  className="flex flex-col items-center gap-3"
                >
                  <Skeleton className="w-20 h-20 rounded-full" />
                  <Skeleton className="w-16 h-4 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              {(categoriesQuery.data ?? []).map((cat, i) => (
                <motion.div
                  key={String(cat.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={categoriesReveal.visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.08 }}
                  className="flex flex-col items-center gap-2 cursor-pointer group"
                  data-ocid={`categories.item.${i + 1}`}
                >
                  <div className="w-20 h-20 rounded-full bg-white shadow-card flex items-center justify-center text-3xl group-hover:ring-4 group-hover:ring-brand-orange group-hover:animate-wiggle transition-all duration-200">
                    {cat.icon || "🍽️"}
                  </div>
                  <span className="text-xs font-bold text-gray-700 text-center max-w-[80px] leading-tight">
                    {cat.name}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── TRENDING DISHES ── */}
      <section className="py-16 bg-white">
        <div
          ref={dishesReveal.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
            dishesReveal.visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <Badge className="bg-orange-100 text-brand-orange border-0 font-bold mb-3 px-3 py-1">
              🔥 Trending Now
            </Badge>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              Most Popular Dishes
            </h2>
            <p className="text-gray-500 text-base">
              Loved by thousands of hungry hoppers in Srinagar
            </p>
          </div>

          {dishesQuery.isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              data-ocid="dishes.loading_state"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={`skel-dish-${i + 1}`}
                  className="rounded-2xl overflow-hidden"
                >
                  <Skeleton className="h-48 w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-8 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(dishesQuery.data ?? []).map((item, i) => (
                <DishCard
                  key={String(item.id)}
                  item={item}
                  index={i}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}

          {dishesQuery.data && dishesQuery.data.length === 0 && (
            <div
              className="text-center py-12 text-gray-400"
              data-ocid="dishes.empty_state"
            >
              <div className="text-5xl mb-4">🍽️</div>
              <p className="font-semibold">No dishes found — stay tuned!</p>
            </div>
          )}
        </div>
      </section>

      {/* ── FEATURED RESTAURANTS ── */}
      <section className="py-16 bg-background">
        <div
          ref={restaurantsReveal.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
            restaurantsReveal.visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <Badge className="bg-green-100 text-green-700 border-0 font-bold mb-3 px-3 py-1">
              🏆 Top Picks
            </Badge>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              Featured Restaurants
            </h2>
            <p className="text-gray-500 text-base">
              Srinagar’s finest, just a hop away
            </p>
          </div>

          {restaurantsQuery.isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="restaurants.loading_state"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={`skel-rest-${i + 1}`}
                  className="rounded-2xl overflow-hidden"
                >
                  <Skeleton className="h-36 w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-9 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(restaurantsQuery.data ?? []).map((r, i) => (
                <RestaurantCard key={String(r.id)} restaurant={r} index={i} />
              ))}
            </div>
          )}

          {restaurantsQuery.data && restaurantsQuery.data.length === 0 && (
            <div
              className="text-center py-12 text-gray-400"
              data-ocid="restaurants.empty_state"
            >
              <div className="text-5xl mb-4">🏪</div>
              <p className="font-semibold">No restaurants yet — coming soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* ── WHY HUNGRY HOP ── */}
      <section className="py-16 bg-white relative overflow-hidden">
        {/* Confetti dots */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {CONFETTI_DOTS.map((dot) => (
            <div
              key={`dot-${dot.top}-${dot.left}`}
              className="absolute rounded-full opacity-20"
              style={{
                top: dot.top,
                left: dot.left,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                background: dot.color,
              }}
            />
          ))}
        </div>

        <div
          ref={featuresReveal.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 relative z-10 transition-all duration-700 ${
            featuresReveal.visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              Why Hungry Hop?
            </h2>
            <p className="text-gray-500 text-base">
              We make every delivery a celebration
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                animate={featuresReveal.visible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12 }}
                className="text-center group"
                data-ocid="features.card"
              >
                <div className="w-20 h-20 mx-auto rounded-2xl bg-orange-50 flex items-center justify-center text-4xl mb-4 group-hover:scale-110 group-hover:bg-orange-100 transition-all duration-200 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* UPI payment badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {UPI_METHODS.map(({ name, color }) => (
              <div
                key={name}
                className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-5 py-2.5 shadow-sm"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: color }}
                />
                <span className="font-semibold text-sm text-gray-700">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-brand-orange text-white" data-ocid="footer.panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Logo + Tagline */}
            <div>
              <img
                src="/assets/generated/hungry-hop-logo-transparent.dim_400x200.png"
                alt="Hungry Hop"
                className="h-12 w-auto mb-3 brightness-0 invert"
              />
              <p className="text-orange-100 text-sm leading-relaxed">
                Hop Into Happiness, One Bite at a Time.
                <br />
                Your favorite food, delivered fast in Srinagar.
              </p>
            </div>

            {/* Nav Links */}
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-white mb-1">Quick Links</h4>
              {[...NAV_LINKS, "Contact Us"].map((link) => (
                <a
                  key={link}
                  href="/"
                  className="text-orange-200 hover:text-white text-sm transition-colors"
                  data-ocid="footer.link"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Contact + Social */}
            <div>
              <h4 className="font-bold text-white mb-3">Get in Touch</h4>
              <div className="flex flex-col gap-2 mb-5">
                <div className="flex items-center gap-2 text-orange-100 text-sm">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Serving Srinagar, Kashmir</span>
                </div>
                <div className="flex items-center gap-2 text-orange-100 text-sm">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>+91 90000 00000</span>
                </div>
                <div className="flex items-center gap-2 text-orange-100 text-sm">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>hello@hungryhop.in</span>
                </div>
              </div>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: "Facebook" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Twitter, label: "Twitter" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="/"
                    aria-label={label}
                    className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                    data-ocid="footer.link"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-orange-200">
            <span>
              © {new Date().getFullYear()} Hungry Hop. All rights reserved.
            </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
