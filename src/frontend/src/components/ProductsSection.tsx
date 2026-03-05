import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, MapPin, Package } from "lucide-react";
import { motion } from "motion/react";
import { forwardRef } from "react";
import type { Product } from "../backend.d";
import { useGetAllActiveProducts } from "../hooks/useQueries";

// ── Static keys for skeleton loaders ─────────────────────
const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

// ── Sample fallback data ──────────────────────────────────
const SAMPLE_PRODUCTS: Product[] = [
  {
    id: BigInt(1),
    name: "Professional Football",
    category: "Team Sports",
    description:
      "FIFA-approved match ball used by top leagues worldwide. Superior grip, consistent trajectory, and all-weather durability.",
    origin: "Germany",
    destination: "India",
    price: 89.99,
    isActive: true,
    createdAt: BigInt(0),
  },
  {
    id: BigInt(2),
    name: "Carbon Fiber Tennis Racket",
    category: "Racket Sports",
    description:
      "High-modulus carbon fiber frame delivering exceptional power and control for tournament-level players.",
    origin: "Japan",
    destination: "UAE",
    price: 249.99,
    isActive: true,
    createdAt: BigInt(0),
  },
  {
    id: BigInt(3),
    name: "Olympic Barbell Set",
    category: "Fitness",
    description:
      "IWF-certified 20kg barbell with precision knurling and stainless steel finish. Includes 160kg of calibrated plates.",
    origin: "USA",
    destination: "UK",
    price: 599.99,
    isActive: true,
    createdAt: BigInt(0),
  },
  {
    id: BigInt(4),
    name: "Kayak Pro 500",
    category: "Water Sports",
    description:
      "Expedition-grade rotomolded kayak with ergonomic cockpit, adjustable seating, and integrated storage hatches.",
    origin: "Sweden",
    destination: "Australia",
    price: 1299.99,
    isActive: true,
    createdAt: BigInt(0),
  },
  {
    id: BigInt(5),
    name: "Boxing Gloves Elite",
    category: "Combat Sports",
    description:
      "Genuine leather competition gloves with multi-layer foam padding. AIBA approved for professional bouts.",
    origin: "Pakistan",
    destination: "USA",
    price: 79.99,
    isActive: true,
    createdAt: BigInt(0),
  },
  {
    id: BigInt(6),
    name: "Cycling Helmet Aero",
    category: "Cycling",
    description:
      "UCI-approved aerodynamic road helmet. Optimized airflow channeling with MIPS impact protection system.",
    origin: "Italy",
    destination: "Canada",
    price: 149.99,
    isActive: true,
    createdAt: BigInt(0),
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  "Team Sports": "bg-blue-100 text-blue-700 border-blue-200",
  "Racket Sports": "bg-purple-100 text-purple-700 border-purple-200",
  Fitness: "bg-green-100 text-green-700 border-green-200",
  "Water Sports": "bg-cyan-100 text-cyan-700 border-cyan-200",
  "Combat Sports": "bg-red-100 text-red-700 border-red-200",
  Cycling: "bg-orange-100 text-orange-700 border-orange-200",
};

function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const categoryColor =
    CATEGORY_COLORS[product.category] ||
    "bg-gray-100 text-gray-700 border-gray-200";

  return (
    <motion.div
      data-ocid={`products.item.${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
      className="group bg-card border border-border rounded-2xl overflow-hidden card-hover shadow-xs"
    >
      {/* Category-colored header band */}
      <div className="h-1.5 w-full bg-gradient-to-r from-navy-800 to-navy-600" />

      <div className="p-6">
        {/* Category badge */}
        <span
          className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full border ${categoryColor} mb-4`}
        >
          {product.category}
        </span>

        {/* Product name */}
        <h3 className="font-heading text-lg font-bold text-foreground mb-2 line-clamp-1">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Origin → Destination */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-5">
          <MapPin size={12} className="text-gold-500 flex-shrink-0" />
          <span className="font-medium">{product.origin}</span>
          <ArrowRight size={10} className="flex-shrink-0" />
          <span className="font-medium">{product.destination}</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-wide">
              From
            </span>
            <div className="font-display text-xl font-bold text-foreground">
              ${product.price.toFixed(2)}
            </div>
          </div>
          <button
            type="button"
            className="flex items-center gap-1.5 text-xs font-semibold text-navy-800 bg-gold-500/15 hover:bg-gold-500 hover:text-white px-3.5 py-2 rounded-lg transition-all duration-200 border border-gold-500/30 hover:border-gold-500"
          >
            Inquire
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ProductSkeleton() {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <div className="h-1.5 w-full bg-muted" />
      <div className="p-6 flex flex-col gap-3">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-32" />
        <div className="flex justify-between items-center mt-2">
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

const ProductsSection = forwardRef<HTMLElement>((_, ref) => {
  const { data: products, isLoading, isError } = useGetAllActiveProducts();

  const displayProducts =
    products && products.length > 0 ? products : SAMPLE_PRODUCTS;

  return (
    <section ref={ref} id="products" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold-500 text-sm font-heading font-semibold tracking-[0.2em] uppercase mb-4">
            Our Catalogue
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
            Featured Products
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Browse our selection of globally sourced sports equipment available
            for import and export. Contact us for custom orders or bulk pricing.
          </p>
        </motion.div>

        {/* Loading state */}
        {isLoading && (
          <div
            data-ocid="products.loading_state"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SKELETON_KEYS.map((k) => (
              <ProductSkeleton key={k} />
            ))}
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div className="text-center py-16 text-muted-foreground">
            <p>Failed to load products. Showing sample catalogue.</p>
          </div>
        )}

        {/* Products grid */}
        {!isLoading && (
          <div
            data-ocid="products.list"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayProducts.length === 0 ? (
              <div
                data-ocid="products.empty_state"
                className="col-span-full flex flex-col items-center justify-center py-20 text-muted-foreground gap-4"
              >
                <Package size={40} className="opacity-30" />
                <p className="text-sm">No products available at the moment.</p>
              </div>
            ) : (
              displayProducts.map((product, i) => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  index={i}
                />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
});

ProductsSection.displayName = "ProductsSection";
export default ProductsSection;
