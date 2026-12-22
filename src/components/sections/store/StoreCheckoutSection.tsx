import { useState } from "react";
import { useSiteForm } from "@/components/kit/submitForm";
import Media from "@/components/kit/Media";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import {
  ShoppingBag,
  CreditCard,
  Lock,
  CheckCircle2,
  ShieldCheck,
  Truck,
  RefreshCw,
  Smartphone,
  Camera,
  UserCheck,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ProductImage = {
  src: string;
  alt: string;
  type: "product" | "model";
  label: string;
};

export type Product = {
  id: string;
  title: string;
  meta: string;
  price?: string;
  numericPrice?: number;
  description: string;
  images: ProductImage[];
  sizes: string[];
};

const STORE_PRODUCTS: Product[] = [
  {
    id: "chaqueta-denim",
    title: "Chaqueta Denim Urbana",
    meta: "Edición limitada",
    price: "89,90 €",
    numericPrice: 89.9,
    description: "Confeccionada a mano con acabados duraderos y actitud callejera única.",
    images: [
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797918938460-uqiinf1e.png",
        alt: "Chaqueta Denim Urbana VIBE GUA - Vista frontal de la prenda",
        type: "product",
        label: "Prenda • Vista Frontal"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797919298335-0qoxkdeu.png",
        alt: "Back view on fit body of younf motocyclist wears helmet, black longsleeve henley shirt and club denim jacket with his ha",
        type: "product",
        label: "Prenda • Vista Posterior"
      },
      {
        src: "https://img.b2bpic.net/free-photo/portrait-redhead-girl-wearing-trendy-clothes-with-wireless-headphones-holding-takeaway-coffee-outside-cafe_613910-17706.jpg?_wi=2",
        alt: "Modelo luciendo la Chaqueta Denim Urbana en la ciudad",
        type: "model",
        label: "Modelo • Estilo Urbano"
      },
      {
        src: "https://img.b2bpic.net/free-photo/man-with-skateboard_23-2148012853.jpg",
        alt: "Man with skateboard",
        type: "model",
        label: "Modelo • Lookbook Calle"
      },
      {
        src: "https://img.b2bpic.net/free-photo/happy-woman-posing-her-bike-street_23-2148765706.jpg",
        alt: "Happy woman posing on her bike in the street",
        type: "model",
        label: "Modelo • Sesión Exterior"
      }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "polera-oversize",
    title: "Polera Oversize VIBE",
    meta: "100% orgánico",
    price: "34,90 €",
    numericPrice: 34.9,
    description: "Algodón cien por ciento orgánico con corte holgado y diseño minimalista.",
    images: [
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920408398-3o2510as.png",
        alt: "Young girl in white t-shirt holding hand on head and looking upset , front view.",
        type: "product",
        label: "Prenda • Vista Frontal"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920415906-alnvig0v.png",
        alt: "Handsome teen boy in a white t-shirt",
        type: "product",
        label: "Prenda • Vista Posterior"
      },
      {
        src: "https://img.b2bpic.net/free-photo/upset-european-man-white-shirt-with-tattooed-arms-sitting-outdoors_181624-59916.jpg?_wi=2",
        alt: "Modelo sentado luciendo la Polera Oversize VIBE GUA",
        type: "model",
        label: "Modelo • Look Casual"
      },
      {
        src: "https://img.b2bpic.net/free-photo/beautiful-skater-girl-grey-t-short-stays-front-white-wall_231208-2345.jpg",
        alt: "Beautiful Skater girl in grey t-short stays in front of white wall",
        type: "model",
        label: "Modelo • Estilo Libre"
      },
      {
        src: "https://img.b2bpic.net/free-photo/portrait-handsome-asian-man-using-smartphone-outdoors-city_23-2149086963.jpg",
        alt: "Portrait of handsome asian man using smartphone outdoors in the city",
        type: "model",
        label: "Modelo • Fondo Urbano"
      }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "gorro-street",
    title: "Gorros y Accesorios Street",
    meta: "Diseño exclusivo",
    price: "24,90 €",
    numericPrice: 24.9,
    description: "Detalles artesanales que completan tu estilo urbano diario con autenticidad.",
    images: [
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920427087-ouxfw2uu.png",
        alt: "Teenage girl in color beanie for youth apparel shoot",
        type: "product",
        label: "Prenda • Vista Principal"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920438749-pwhfe69u.png",
        alt: "Creative trucker hat still life",
        type: "product",
        label: "Prenda • Detalle Bordado"
      },
      {
        src: "https://img.b2bpic.net/free-photo/stylish-casual-hipster-girl-cap-jeans-wear-against-large-graffiti-wall_627829-7731.jpg?_wi=2",
        alt: "Modelo con gorro VIBE GUA frente a grafiti urbano",
        type: "model",
        label: "Modelo • Estilo Hipster"
      },
      {
        src: "https://img.b2bpic.net/free-photo/top-view-happy-african-male-teenager-lying-grass_171337-9554.jpg",
        alt: "Top view of a happy african male teenager lying on a grass",
        type: "model",
        label: "Modelo • Skater Style"
      },
      {
        src: "https://img.b2bpic.net/free-photo/fascinating-white-girl-touching-her-face-laughing-urban-background-refined-blonde-woman-stylish-red-hat-spending-time-outdoor-spring-weekend_197531-25911.jpg",
        alt: "Fascinating white girl touching her face and laughing on urban background Refined blonde woman in stylish red hat spendi",
        type: "model",
        label: "Modelo • Retrato Calle"
      }
    ],
    sizes: ["Única"]
  },
  {
    id: "coleccion-arte",
    title: "Colección Edición Arte",
    meta: "12+ diseños",
    price: "99,90 €",
    numericPrice: 99.9,
    description: "Piezas únicas pintadas a mano inspiradas en el arte urbano contemporáneo.",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/fine-art_1122-2028.jpg",
        alt: "fine art",
        type: "product",
        label: "Prenda • Vista Frontal Arte"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920474347-xi6fyrrw.png",
        alt: "Hooded sweatshirt in black perfect for autumn generated by AI",
        type: "product",
        label: "Prenda • Detalle Ilustración"
      },
      {
        src: "https://img.b2bpic.net/free-photo/young-stylish-skateboarder-black-hoodie-cap-sits-ramp-skatepark-summer-time_613910-20869.jpg?_wi=2",
        alt: "Modelo luciendo la sudadera Edición Arte en el skatepark",
        type: "model",
        label: "Modelo • Skatepark"
      },
      {
        src: "https://img.b2bpic.net/free-photo/young-girl-white-sweatshirt_114579-21995.jpg",
        alt: "Young girl in white sweatshirt.",
        type: "model",
        label: "Modelo • Galería Urbana"
      },
      {
        src: "https://img.b2bpic.net/free-photo/skater-girl-urban-hiding-her-face-from-sun_23-2148787280.jpg",
        alt: "Skater girl in the urban hiding her face from the sun",
        type: "model",
        label: "Modelo • Noche Urbana"
      }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "conjunto-unisex",
    title: "Conjuntos Urbanos Unisex",
    meta: "Estilo propio",
    price: "79,90 €",
    numericPrice: 79.9,
    description: "Prendas cómodas con estilo propio y materiales de alta calidad artesanal.",
    images: [
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920487022-wj5vjdbo.png",
        alt: "Attractive woman in stylish hipster outfit yellow top on white isolated wall",
        type: "product",
        label: "Prenda • Vista Completa"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920498302-menl0p6w.png",
        alt: "Abstract background in blue tones",
        type: "product",
        label: "Prenda • Detalle Textura"
      },
      {
        src: "https://img.b2bpic.net/free-photo/modern-interracial-young-couple-wearing-sunglasses-standing-staircase-looking-each-other_23-2148151901.jpg?_wi=2",
        alt: "Pareja de modelos luciendo los Conjuntos Urbanos Unisex",
        type: "model",
        label: "Modelos • Estilo Pareja"
      },
      {
        src: "https://img.b2bpic.net/free-photo/stock-photo-beautiful-young-woman-olive-sportive-suit-black-sneakers-walking-with-hands-pockets-trendy-model-sportsuit-with-joggers-hoodie-walking-inthe-street_132075-9178.jpg",
        alt: "Stock photo of a beautiful young woman in olive sportive suit and black sneakers walking with hands in pockets. Trendy m",
        type: "model",
        label: "Modelo • Look Femenino"
      },
      {
        src: "https://img.b2bpic.net/free-photo/fit-adult-man-exercising-outdoors_23-2148531081.jpg",
        alt: "Fit adult man exercising outdoors",
        type: "model",
        label: "Modelo • Look Masculino"
      }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "pantalon-cargo",
    title: "Pantalón Cargo Streetwear",
    meta: "Resistencia & Estilo",
    price: "59,90 €",
    numericPrice: 59.9,
    description: "Pantalón cargo estructurado con múltiples bolsillos tácticos y ajuste personalizado.",
    images: [
      {
        src: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920512296-z1lhnuh3.png",
        alt: "Young adult on tokyo streets",
        type: "product",
        label: "Prenda • Vista Frontal"
      },
      {
        src: "https://img.b2bpic.net/free-photo/portrait-redhead-girl-wearing-trendy-clothes-with-wireless-headphones-holding-takeaway-coffee-outside-cafe_613910-17706.jpg?_wi=2",
        alt: "cargo pants tactical pocket detail metal buckle",
        type: "product",
        label: "Prenda • Detalle Bolsillos"
      },
      {
        src: "https://img.b2bpic.net/free-photo/fine-art_1122-2028.jpg",
        alt: "Modelo posando con Pantalón Cargo Streetwear VIBE GUA",
        type: "model",
        label: "Modelo • Arte Moda"
      },
      {
        src: "https://img.b2bpic.net/free-photo/portrait-redhead-girl-wearing-trendy-clothes-with-wireless-headphones-holding-takeaway-coffee-outside-cafe_613910-17706.jpg?_wi=2",
        alt: "streetwear model wearing black cargo pants and sneakers urban style",
        type: "model",
        label: "Modelo • Street Style"
      },
      {
        src: "https://img.b2bpic.net/free-photo/portrait-redhead-girl-wearing-trendy-clothes-with-wireless-headphones-holding-takeaway-coffee-outside-cafe_613910-17706.jpg?_wi=2",
        alt: "model posing in cargo trousers city architecture backdrop",
        type: "model",
        label: "Modelo • Arquitectura Urb"
      }
    ],
    sizes: ["S", "M", "L", "XL"]
  }
];

type ProductCardProps = {
  product: Product;
  isSelected: boolean;
  onSelectProduct: (product: Product) => void;
  onOpenGallery: (product: Product, initialImageIndex?: number) => void;
};

function ProductCardItem({ product, isSelected, onSelectProduct, onOpenGallery }: ProductCardProps) {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"all" | "product" | "model">("all");

  const activeImage = product.images[activeImageIndex] || product.images[0];

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const productPhotosCount = product.images.filter((img) => img.type === "product").length;
  const modelPhotosCount = product.images.filter((img) => img.type === "model").length;

  return (
    <div
      className={cn(
        "kit-card rounded-[var(--radius-card)] overflow-hidden border transition-all duration-300 flex flex-col justify-between",
        isSelected
          ? "border-accent shadow-[0_0_25px_rgba(196,242,48,0.15)] bg-card"
          : "border-border bg-card hover:border-accent/50"
      )}
    >
      <div>
        {/* Category Filter Bar above Image */}
        <div className="p-3 bg-muted/40 border-b border-border flex items-center justify-between text-xs font-serif uppercase tracking-wider">
          <span className="text-muted-foreground text-[11px] flex items-center gap-1 font-bold">
            <Layers className="w-3.5 h-3.5 text-accent" /> {product.images.length} fotos
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={cn(
                "px-2 py-0.5 rounded-[var(--radius)] transition-colors text-[10px]",
                activeTab === "all" ? "bg-accent text-accent-foreground font-bold" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Todas
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("product")}
              className={cn(
                "px-2 py-0.5 rounded-[var(--radius)] transition-colors text-[10px] flex items-center gap-1",
                activeTab === "product" ? "bg-accent text-accent-foreground font-bold" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Camera className="w-3 h-3" /> Prenda ({productPhotosCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("model")}
              className={cn(
                "px-2 py-0.5 rounded-[var(--radius)] transition-colors text-[10px] flex items-center gap-1",
                activeTab === "model" ? "bg-accent text-accent-foreground font-bold" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <UserCheck className="w-3 h-3" /> Modelos ({modelPhotosCount})
            </button>
          </div>
        </div>

        {/* Main Image Box */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted group">
          <Media
            src={activeImage.src}
            alt={activeImage.alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Top Overlays */}
          <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
            {product.price && (
              <span className="bg-accent text-accent-foreground font-serif text-sm font-bold px-3 py-1 rounded-[var(--radius)] shadow-md tracking-wider">
                {product.price}
              </span>
            )}
          </div>

          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <span
              className={cn(
                "font-serif text-[10px] px-2.5 py-1 rounded-[var(--radius)] uppercase tracking-wider font-bold shadow-sm border backdrop-blur-md",
                activeImage.type === "product"
                  ? "bg-background/90 text-accent border-accent/40"
                  : "bg-background/90 text-sky-400 border-sky-400/40"
              )}
            >
              {activeImage.type === "product" ? "Foto Prenda" : "Modelo Usándolo"}
            </span>
            <span className="bg-background/90 text-foreground font-serif text-[10px] px-2 py-1 rounded-[var(--radius)] border border-border font-mono font-bold">
              {activeImageIndex + 1}/{product.images.length}
            </span>
          </div>

          {/* Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrevImage}
            aria-label="Foto anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 hover:bg-background text-foreground border border-border flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity z-10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNextImage}
            aria-label="Foto siguiente"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 hover:bg-background text-foreground border border-border flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity z-10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Bottom Overlay Label & Fullscreen gallery trigger */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-6 flex items-center justify-between text-white z-10">
            <span className="text-xs font-serif uppercase tracking-wider text-white/90 truncate max-w-[65%]">
              {activeImage.label}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenGallery(product, activeImageIndex);
              }}
              className="px-2.5 py-1 rounded-[var(--radius)] bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-[10px] font-serif uppercase tracking-wider flex items-center gap-1 transition-colors"
            >
              <Maximize2 className="w-3 h-3" /> Ver Galería
            </button>
          </div>
        </div>

        {/* Interactive Thumbnail Strip */}
        <div className="p-3 bg-muted/20 border-b border-border space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-serif uppercase text-muted-foreground">
            <span>Fotos del producto y modelos:</span>
            <span>Haz clic para cambiar</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {product.images.map((img, idx) => {
              const isImgActive = idx === activeImageIndex;
              const isFilteredOut = activeTab !== "all" && img.type !== activeTab;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={cn(
                    "relative aspect-square rounded-[var(--radius)] overflow-hidden border transition-all",
                    isImgActive
                      ? "border-accent ring-2 ring-accent/40 scale-95 z-10"
                      : "border-border opacity-70 hover:opacity-100",
                    isFilteredOut && "opacity-30 border-dashed"
                  )}
                  title={img.label}
                >
                  <Media src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                  <span
                    className={cn(
                      "absolute top-0.5 right-0.5 w-2 h-2 rounded-full",
                      img.type === "product" ? "bg-accent" : "bg-sky-400"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Details */}
        <div className="p-6 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[length:var(--text-h3)] font-serif uppercase text-foreground leading-tight">
              {product.title}
            </h3>
            {product.price && (
              <span className="text-xl font-bold font-serif text-accent shrink-0 whitespace-nowrap">
                {product.price}
              </span>
            )}
          </div>

          <p className="text-muted-foreground text-[length:var(--text-small)] line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Sizes preview */}
          <div className="pt-2 flex items-center gap-2">
            <span className="text-xs text-muted-foreground uppercase font-serif tracking-wider font-medium">Tallas:</span>
            <div className="flex flex-wrap gap-1">
              {product.sizes.map((sz) => (
                <span key={sz} className="text-xs px-2 py-0.5 rounded-[var(--radius)] bg-muted text-foreground border border-border font-serif uppercase">
                  {sz}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 pt-0">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className={cn(
            "w-full py-3 text-sm font-serif uppercase tracking-wider flex items-center justify-center gap-2",
            isSelected ? "btn-primary" : "btn-secondary"
          )}
        >
          <ShoppingBag className="w-4 h-4" />
          <NickhoRollLabel
            text={
              isSelected
                ? product.price
                  ? `Seleccionado (${product.price})`
                  : "Seleccionado"
                : product.price
                ? `Comprar • ${product.price}`
                : "Comprar"
            }
          />
        </button>
      </div>
    </div>
  );
}

type ProductGalleryModalProps = {
  product: Product | null;
  initialIndex?: number;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
};

function ProductGalleryModal({ product, initialIndex = 0, onClose, onSelectProduct }: ProductGalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
  const [modalTab, setModalTab] = useState<"all" | "product" | "model">("all");

  if (!product) return null;

  const activeImg = product.images[currentIndex] || product.images[0];
  const productPhotos = product.images.filter((img) => img.type === "product");
  const modelPhotos = product.images.filter((img) => img.type === "model");

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
      <div className="bg-card text-card-foreground border border-border rounded-[var(--radius-card)] max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative">
        {/* Modal Header */}
        <div className="p-4 md:px-6 md:py-4 border-b border-border flex items-center justify-between bg-muted/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-serif tracking-widest text-accent font-bold">Galería Multimétodo VIBE GUA</span>
              <span className="text-xs text-muted-foreground font-mono">({product.images.length} Fotos)</span>
            </div>
            <h3 className="text-xl md:text-2xl font-serif uppercase text-foreground leading-none mt-1">{product.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-muted border border-border text-foreground hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Large Image Viewer */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="relative aspect-[4/3] bg-black/90 rounded-[var(--radius-card)] overflow-hidden border border-border flex items-center justify-center group">
              <Media src={activeImg.src} alt={activeImg.alt} className="w-full h-full object-contain" />

              {/* Prev / Next buttons */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 hover:bg-background text-foreground border border-border flex items-center justify-center shadow-lg transition-transform hover:scale-105"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 hover:bg-background text-foreground border border-border flex items-center justify-center shadow-lg transition-transform hover:scale-105"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Category indicator badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <span
                  className={cn(
                    "px-3 py-1 rounded-full font-serif text-xs uppercase tracking-wider font-bold shadow-md border",
                    activeImg.type === "product"
                      ? "bg-accent text-accent-foreground border-accent"
                      : "bg-sky-500 text-white border-sky-400"
                  )}
                >
                  {activeImg.type === "product" ? "Foto de la Prenda" : "Modelo usándolo"}
                </span>
                <span className="bg-background/90 text-foreground text-xs px-2.5 py-1 rounded-full font-mono border border-border">
                  {currentIndex + 1} de {product.images.length}
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-muted/40 rounded-[var(--radius)] border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-serif uppercase">
              <span className="text-foreground font-bold">{activeImg.label}</span>
              <span className="text-muted-foreground">{activeImg.alt}</span>
            </div>
          </div>

          {/* Sidebar & Thumbnail Selection */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Filter Tabs */}
              <div className="space-y-2">
                <span className="text-xs font-serif uppercase text-muted-foreground tracking-wider block">Filtrar Fotografías:</span>
                <div className="grid grid-cols-3 gap-1.5 bg-muted p-1 rounded-[var(--radius)] border border-border text-xs font-serif uppercase">
                  <button
                    type="button"
                    onClick={() => setModalTab("all")}
                    className={cn(
                      "py-1.5 rounded-[var(--radius)] text-center transition-all",
                      modalTab === "all" ? "bg-card text-accent font-bold shadow-sm" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Todas ({product.images.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab("product")}
                    className={cn(
                      "py-1.5 rounded-[var(--radius)] text-center transition-all",
                      modalTab === "product" ? "bg-card text-accent font-bold shadow-sm" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Prenda ({productPhotos.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab("model")}
                    className={cn(
                      "py-1.5 rounded-[var(--radius)] text-center transition-all",
                      modalTab === "model" ? "bg-card text-accent font-bold shadow-sm" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Modelos ({modelPhotos.length})
                  </button>
                </div>
              </div>

              {/* Thumbnails list */}
              <div className="space-y-2">
                <span className="text-xs font-serif uppercase text-muted-foreground tracking-wider block">Selecciona una imagen:</span>
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2 max-h-60 overflow-y-auto pr-1">
                  {product.images.map((img, idx) => {
                    const isSelected = idx === currentIndex;
                    const isHiddenByTab = modalTab !== "all" && img.type !== modalTab;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        className={cn(
                          "relative aspect-square rounded-[var(--radius)] overflow-hidden border transition-all text-left",
                          isSelected
                            ? "border-accent ring-2 ring-accent/40 scale-95 z-10"
                            : "border-border opacity-70 hover:opacity-100",
                          isHiddenByTab && "opacity-30"
                        )}
                      >
                        <Media src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                        <span
                          className={cn(
                            "absolute bottom-1 left-1 text-[8px] px-1 py-0.2 rounded font-serif uppercase font-bold text-white shadow",
                            img.type === "product" ? "bg-accent text-accent-foreground" : "bg-sky-500"
                          )}
                        >
                          {img.type === "product" ? "Prenda" : "Modelo"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Product Info */}
              <div className="pt-2 border-t border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-serif uppercase text-muted-foreground">{product.meta}</span>
                  <span className="text-xl font-serif font-bold text-accent">{product.price}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{product.description}</p>
              </div>
            </div>

            {/* Action button */}
            <div className="pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="w-full btn-primary py-3.5 text-sm font-serif uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <NickhoRollLabel text={`Comprar ${product.title} • ${product.price}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StoreCheckoutSection() {
  const [selectedProductId, setSelectedProductId] = useState<string>(STORE_PRODUCTS[0].id);
  const [selectedSize, setSelectedSize] = useState<string>(STORE_PRODUCTS[0].sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "bizum" | "paypal">("card");
  const [selectedProductImgIndex, setSelectedProductImgIndex] = useState<number>(0);

  // Gallery Modal state
  const [galleryProduct, setGalleryProduct] = useState<Product | null>(null);
  const [galleryInitialIdx, setGalleryInitialIdx] = useState<number>(0);

  const form = useSiteForm();

  const selectedProduct = STORE_PRODUCTS.find((p) => p.id === selectedProductId) || STORE_PRODUCTS[0];

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setSelectedSize(product.sizes[0]);
    setSelectedProductImgIndex(0);
    const checkoutEl = document.getElementById("checkout-form");
    if (checkoutEl) {
      checkoutEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenGallery = (product: Product, initialIdx = 0) => {
    setGalleryProduct(product);
    setGalleryInitialIdx(initialIdx);
  };

  const currentSelectedImage = selectedProduct.images[selectedProductImgIndex] || selectedProduct.images[0];

  return (
    <section id="productos" className="py-[var(--section-space)] bg-background text-foreground relative">
      <div className="w-[var(--container)] mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs uppercase font-serif tracking-widest">
            <ShoppingBag className="w-3.5 h-3.5 text-accent" /> Tienda Oficial VIBE GUA
          </div>
          <h2 className="text-[length:var(--text-h2)] md:text-[length:var(--text-h1)] font-serif text-foreground uppercase tracking-tight leading-tight">
            Nuestros Productos & Compra Directa
          </h2>
          <p className="text-muted-foreground text-[length:var(--text-body)] leading-relaxed">
            Cada producto incluye al menos 2 fotos detalladas de la prenda y varias fotos de nuestros modelos luciéndolas en la calle. Selecciona tu prenda, elige tu talla y completa la compra.
          </p>
        </div>

        {/* Product Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STORE_PRODUCTS.map((product) => {
            const isSelected = product.id === selectedProductId;
            return (
              <ProductCardItem
                key={product.id}
                product={product}
                isSelected={isSelected}
                onSelectProduct={handleSelectProduct}
                onOpenGallery={handleOpenGallery}
              />
            );
          })}
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-border/60">
          <div className="kit-card p-5 rounded-[var(--radius-card)] bg-card border border-border flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm uppercase text-foreground">Envío Rápido</h4>
              <p className="text-xs text-muted-foreground">Entrega en 3-5 días hábiles a todo el país.</p>
            </div>
          </div>
          <div className="kit-card p-5 rounded-[var(--radius-card)] bg-card border border-border flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm uppercase text-foreground">Pago 100% Seguro</h4>
              <p className="text-xs text-muted-foreground">Encriptación SSL y procesado protegido.</p>
            </div>
          </div>
          <div className="kit-card p-5 rounded-[var(--radius-card)] bg-card border border-border flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm uppercase text-foreground">Garantía VIBE GUA</h4>
              <p className="text-xs text-muted-foreground">15 días para cambios y devoluciones sencillas.</p>
            </div>
          </div>
        </div>

        {/* Formulario de Pago y Pedido */}
        <div id="checkout-form" className="scroll-mt-24 max-w-4xl mx-auto kit-card rounded-[var(--radius-card)] border border-accent/40 bg-card p-6 md:p-10 shadow-2xl relative overflow-hidden">
          
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 mb-8 pb-6 border-b border-border">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-accent text-xs font-serif uppercase tracking-widest font-bold">Paso Final</span>
                <h3 className="text-2xl md:text-3xl font-serif text-foreground uppercase tracking-tight flex items-center gap-2">
                  <CreditCard className="w-7 h-7 text-accent" /> Formulario de Pago y Confirmación
                </h3>
              </div>
              <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-[var(--radius)] text-xs font-serif uppercase text-muted-foreground border border-border self-start md:self-auto">
                <Lock className="w-3.5 h-3.5 text-accent" /> Transacción Encriptada
              </div>
            </div>
            <p className="text-muted-foreground text-[length:var(--text-body)] leading-relaxed">
              Completa tus datos de envío y tu información de pago para finalizar tu compra de prendas VIBE GUA.
            </p>
          </div>

          {form.sent ? (
            <div className="py-12 px-6 text-center space-y-6 bg-accent/10 border border-accent/40 rounded-[var(--radius-card)]">
              <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-serif text-foreground uppercase">¡Pago y Pedido Confirmado!</h4>
                <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                  Muchas gracias por comprar en <strong className="text-foreground">VIBE GUA</strong>. Hemos registrado tu pedido de <strong className="text-accent">{selectedProduct.title}</strong>.
                </p>
                <p className="text-xs font-serif uppercase text-muted-foreground pt-2">
                  Hemos enviado los detalles a la dirección de correo configurada (<strong className="text-foreground">VIBEGUA@icloud.com</strong>).
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="space-y-8">
              {form.honeypot}

              {/* Product Summary Box inside Checkout with interactive photo switcher */}
              <div className="p-4 md:p-6 rounded-[var(--radius-card)] bg-muted/60 border border-border space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-serif uppercase tracking-widest text-accent font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Resumen de tu Pedido & Vista Multimétodo:
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleOpenGallery(selectedProduct, selectedProductImgIndex)}
                    className="text-xs text-muted-foreground hover:text-accent font-serif uppercase flex items-center gap-1"
                  >
                    <Maximize2 className="w-3 h-3" /> Galería Completa
                  </button>
                </div>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-20 h-20 rounded-[var(--radius)] overflow-hidden border border-border shrink-0 bg-muted">
                      <Media
                        src={currentSelectedImage.src}
                        alt={currentSelectedImage.alt}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={cn(
                          "absolute bottom-0 inset-x-0 text-[8px] font-serif uppercase font-bold text-center py-0.5 text-white shadow",
                          currentSelectedImage.type === "product" ? "bg-accent text-accent-foreground" : "bg-sky-500"
                        )}
                      >
                        {currentSelectedImage.type === "product" ? "Prenda" : "Modelo"}
                      </span>
                    </div>

                    <div>
                      <h5 className="font-serif text-foreground uppercase text-base">{selectedProduct.title}</h5>
                      <p className="text-xs text-muted-foreground">{selectedProduct.meta} • {currentSelectedImage.label}</p>
                      {selectedProduct.price && (
                        <p className="text-xs font-bold font-serif text-accent mt-0.5">Precio unitario: {selectedProduct.price}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    {/* Size Selector */}
                    <div className="flex items-center gap-2">
                      <label htmlFor="talla_producto" className="text-xs text-muted-foreground font-serif uppercase tracking-wider">Talla:</label>
                      <select
                        id="talla_producto"
                        name="talla_producto"
                        value={selectedSize}
                        onChange={(e) => setSelectedSize(e.target.value)}
                        className="bg-background text-foreground text-xs font-serif uppercase px-2.5 py-1.5 rounded-[var(--radius)] border border-border focus:border-accent outline-none"
                      >
                        {selectedProduct.sizes.map((sz) => (
                          <option key={sz} value={sz}>
                            {sz}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2">
                      <label htmlFor="cantidad" className="text-xs text-muted-foreground font-serif uppercase tracking-wider">Cant:</label>
                      <div className="flex items-center border border-border rounded-[var(--radius)] bg-background">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground font-serif font-bold"
                        >
                          -
                        </button>
                        <span className="px-2.5 py-1 text-xs font-serif text-foreground font-bold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => q + 1)}
                          className="px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground font-serif font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Calculated Total Price */}
                    {selectedProduct.numericPrice ? (
                      <div className="text-right pl-2 border-l border-border/60">
                        <span className="text-[10px] text-muted-foreground uppercase font-serif tracking-wider block">Total Pedido:</span>
                        <span className="text-base font-bold font-serif text-accent">
                          {(selectedProduct.numericPrice * quantity).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Photo selection thumbnails inside checkout summary */}
                <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-serif uppercase text-muted-foreground shrink-0">Fotos disponibles ({selectedProduct.images.length}):</span>
                  <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                    {selectedProduct.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedProductImgIndex(idx)}
                        className={cn(
                          "relative w-8 h-8 rounded-[var(--radius)] overflow-hidden border transition-all shrink-0",
                          idx === selectedProductImgIndex
                            ? "border-accent ring-2 ring-accent/30 scale-105"
                            : "border-border opacity-70 hover:opacity-100"
                        )}
                        title={img.label}
                      >
                        <Media src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hidden input fields to pass selected product to form submit */}
                <input type="hidden" name="producto_nombre" value={selectedProduct.title} />
                <input type="hidden" name="producto_id" value={selectedProduct.id} />
                <input type="hidden" name="talla_seleccionada" value={selectedSize} />
                <input type="hidden" name="cantidad_pedida" value={String(quantity)} />
                <input type="hidden" name="precio_unidad" value={selectedProduct.price || "Consultar"} />
                <input type="hidden" name="precio_total" value={selectedProduct.numericPrice ? `${(selectedProduct.numericPrice * quantity).toFixed(2)} €` : "Consultar"} />
              </div>

              {/* Step 1: Customer & Shipping Details */}
              <div className="space-y-4">
                <h4 className="text-sm font-serif uppercase tracking-wider text-foreground border-b border-border pb-2">
                  1. Datos de Contacto y Envío
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="nombre_cliente" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="nombre_cliente"
                      name="nombre_cliente"
                      required
                      placeholder="Ej. Alex Ramírez"
                      className="w-full bg-background border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground focus:border-accent outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email_cliente" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      id="email_cliente"
                      name="email_cliente"
                      required
                      placeholder=""
                      className="w-full bg-background border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground focus:border-accent outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="telefono_cliente" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                      Teléfono de Contacto *
                    </label>
                    <input
                      type="tel"
                      id="telefono_cliente"
                      name="telefono_cliente"
                      required
                      placeholder="+34 600 000 000"
                      className="w-full bg-background border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground focus:border-accent outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="ciudad_cp" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                      Ciudad y Código Postal *
                    </label>
                    <input
                      type="text"
                      id="ciudad_cp"
                      name="ciudad_cp"
                      required
                      placeholder="Ciudad, Código Postal"
                      className="w-full bg-background border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground focus:border-accent outline-none transition-colors"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="direccion_envio" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                      Dirección Completa de Envío *
                    </label>
                    <input
                      type="text"
                      id="direccion_envio"
                      name="direccion_envio"
                      required
                      placeholder="Calle, Número, Piso, Puerta"
                      className="w-full bg-background border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground focus:border-accent outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Payment Details Form */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <h4 className="text-sm font-serif uppercase tracking-wider text-foreground">
                    2. Formulario de Pago
                  </h4>
                  <span className="text-xs text-accent font-serif uppercase tracking-wider">Pago seguro garantizado</span>
                </div>

                {/* Payment Method Selector */}
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={cn(
                      "p-3.5 rounded-[var(--radius-card)] border text-xs font-serif uppercase tracking-wider flex flex-col items-center gap-2 transition-all",
                      paymentMethod === "card"
                        ? "bg-accent/15 border-accent text-accent font-bold"
                        : "bg-background border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <CreditCard className="w-5 h-5" />
                    Tarjeta de Crédito / Débito
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bizum")}
                    className={cn(
                      "p-3.5 rounded-[var(--radius-card)] border text-xs font-serif uppercase tracking-wider flex flex-col items-center gap-2 transition-all",
                      paymentMethod === "bizum"
                        ? "bg-accent/15 border-accent text-accent font-bold"
                        : "bg-background border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Smartphone className="w-5 h-5" />
                    Bizum / Transferencia
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("paypal")}
                    className={cn(
                      "p-3.5 rounded-[var(--radius-card)] border text-xs font-serif uppercase tracking-wider flex flex-col items-center gap-2 transition-all",
                      paymentMethod === "paypal"
                        ? "bg-accent/15 border-accent text-accent font-bold"
                        : "bg-background border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <ShoppingBag className="w-5 h-5" />
                    PayPal
                  </button>
                </div>

                <input type="hidden" name="metodo_pago" value={paymentMethod} />

                {/* Card details inputs */}
                {paymentMethod === "card" && (
                  <div className="p-4 rounded-[var(--radius-card)] bg-background border border-border space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2 space-y-1.5">
                        <label htmlFor="tarjeta_titular" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                          Nombre del Titular de la Tarjeta *
                        </label>
                        <input
                          type="text"
                          id="tarjeta_titular"
                          name="tarjeta_titular"
                          required
                          placeholder="Nombre impreso en la tarjeta"
                          className="w-full bg-muted border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground focus:border-accent outline-none"
                        />
                      </div>

                      <div className="md:col-span-2 space-y-1.5">
                        <label htmlFor="tarjeta_numero" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                          Número de Tarjeta *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="tarjeta_numero"
                            name="tarjeta_numero"
                            required
                            maxLength={19}
                            placeholder="4532 •••• •••• 8901"
                            className="w-full bg-muted border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground font-mono focus:border-accent outline-none tracking-widest"
                          />
                          <CreditCard className="w-4 h-4 text-muted-foreground absolute right-3.5 top-3.5" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="tarjeta_expiracion" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                          Fecha de Expiración (MM/AA) *
                        </label>
                        <input
                          type="text"
                          id="tarjeta_expiracion"
                          name="tarjeta_expiracion"
                          required
                          maxLength={5}
                          placeholder="MM/AA"
                          className="w-full bg-muted border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground font-mono focus:border-accent outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="tarjeta_cvv" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                          Código CVV / CVC *
                        </label>
                        <input
                          type="password"
                          id="tarjeta_cvv"
                          name="tarjeta_cvv"
                          required
                          maxLength={4}
                          placeholder="123"
                          className="w-full bg-muted border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground font-mono focus:border-accent outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "bizum" && (
                  <div className="p-4 rounded-[var(--radius-card)] bg-background border border-border space-y-2">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Recibirás las instrucciones de pago por Bizum / Transferencia en tu correo (<strong className="text-foreground">VIBEGUA@icloud.com</strong>) al presionar "Realizar Pago".
                    </p>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <div className="p-4 rounded-[var(--radius-card)] bg-background border border-border space-y-2">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Al procesar la solicitud te redirigiremos a la pasarela segura de PayPal para completar tu pedido.
                    </p>
                  </div>
                )}
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label htmlFor="notas_pedido" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                  Observaciones o notas para la entrega (Opcional)
                </label>
                <textarea
                  id="notas_pedido"
                  name="notas_pedido"
                  rows={2}
                  placeholder="Instrucciones especiales para el repartidor o detalles de tu talla..."
                  className="w-full bg-background border border-border rounded-[var(--radius)] px-3.5 py-2.5 text-sm text-foreground focus:border-accent outline-none resize-none transition-colors"
                />
              </div>

              {/* Form Error alert */}
              {form.failed && (
                <div className="p-4 rounded-[var(--radius)] bg-destructive/10 border border-destructive/40 text-destructive text-sm space-y-1">
                  <p className="font-bold font-serif uppercase">Error en la tramitación del pago</p>
                  <p className="text-xs">{form.error || "Ocurrió un inconveniente al enviar la solicitud. Por favor intenta de nuevo."}</p>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={form.sending}
                  className="w-full btn-primary py-4 text-base font-serif uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg hover:shadow-accent/20 transition-all disabled:opacity-50"
                >
                  {form.sending ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Procesando Pedido...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      <NickhoRollLabel text="Finalizar Pedido" />
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-muted-foreground mt-3 font-serif uppercase tracking-wider">
                  Al pulsar el botón confirmas la compra de tu pedido. Los detalles llegarán a VIBEGUA@icloud.com.
                </p>
              </div>
            </form>
          )}
        </div>

      </div>

      {/* Interactive Lightbox / Full Gallery Modal */}
      <ProductGalleryModal
        product={galleryProduct}
        initialIndex={galleryInitialIdx}
        onClose={() => setGalleryProduct(null)}
        onSelectProduct={handleSelectProduct}
      />
    </section>
  );
}
