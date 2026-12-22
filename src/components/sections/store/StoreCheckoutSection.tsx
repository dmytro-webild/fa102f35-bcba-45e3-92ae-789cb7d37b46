import { useState } from "react";
import { useSiteForm } from "@/components/kit/submitForm";
import Media from "@/components/kit/Media";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { ShoppingBag, CreditCard, Lock, CheckCircle2, ShieldCheck, Truck, RefreshCw, Smartphone } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Product = {
  id: string;
  title: string;
  meta: string;
  price?: string;
  numericPrice?: number;
  description: string;
  imageSrc: string;
  imageAlt: string;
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
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-redhead-girl-wearing-trendy-clothes-with-wireless-headphones-holding-takeaway-coffee-outside-cafe_613910-17706.jpg?_wi=2",
    imageAlt: "Chaqueta Denim Urbana VIBE GUA",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "polera-oversize",
    title: "Polera Oversize VIBE",
    meta: "100% orgánico",
    price: "34,90 €",
    numericPrice: 34.9,
    description: "Algodón cien por ciento orgánico con corte holgado y diseño minimalista.",
    imageSrc: "https://img.b2bpic.net/free-photo/upset-european-man-white-shirt-with-tattooed-arms-sitting-outdoors_181624-59916.jpg?_wi=2",
    imageAlt: "Polera Oversize VIBE GUA",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "gorro-street",
    title: "Gorros y Accesorios Street",
    meta: "Diseño exclusivo",
    price: "24,90 €",
    numericPrice: 24.9,
    description: "Detalles artesanales que completan tu estilo urbano diario con autenticidad.",
    imageSrc: "https://img.b2bpic.net/free-photo/stylish-casual-hipster-girl-cap-jeans-wear-against-large-graffiti-wall_627829-7731.jpg?_wi=2",
    imageAlt: "Gorros y Accesorios Street VIBE GUA",
    sizes: ["Única"]
  },
  {
    id: "coleccion-arte",
    title: "Colección Edición Arte",
    meta: "12+ diseños",
    price: "99,90 €",
    numericPrice: 99.9,
    description: "Piezas únicas pintadas a mano inspiradas en el arte urbano contemporáneo.",
    imageSrc: "https://img.b2bpic.net/free-photo/young-stylish-skateboarder-black-hoodie-cap-sits-ramp-skatepark-summer-time_613910-20869.jpg?_wi=2",
    imageAlt: "Colección Edición Arte VIBE GUA",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "conjunto-unisex",
    title: "Conjuntos Urbanos Unisex",
    meta: "Estilo propio",
    price: "79,90 €",
    numericPrice: 79.9,
    description: "Prendas cómodas con estilo propio y materiales de alta calidad artesanal.",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-interracial-young-couple-wearing-sunglasses-standing-staircase-looking-each-other_23-2148151901.jpg?_wi=2",
    imageAlt: "Conjuntos Urbanos Unisex VIBE GUA",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "pantalon-cargo",
    title: "Pantalón Cargo Streetwear",
    meta: "Resistencia & Estilo",
    price: "59,90 €",
    numericPrice: 59.9,
    description: "Pantalón cargo estructurado con múltiples bolsillos tácticos y ajuste personalizado.",
    imageSrc: "https://img.b2bpic.net/free-photo/fine-art_1122-2028.jpg",
    imageAlt: "Pantalón Cargo Streetwear VIBE GUA",
    sizes: ["S", "M", "L", "XL"]
  }
];

export default function StoreCheckoutSection() {
  const [selectedProductId, setSelectedProductId] = useState<string>(STORE_PRODUCTS[0].id);
  const [selectedSize, setSelectedSize] = useState<string>(STORE_PRODUCTS[0].sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "bizum" | "paypal">("card");

  const form = useSiteForm();

  const selectedProduct = STORE_PRODUCTS.find((p) => p.id === selectedProductId) || STORE_PRODUCTS[0];

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setSelectedSize(product.sizes[0]);
    const checkoutEl = document.getElementById("checkout-form");
    if (checkoutEl) {
      checkoutEl.scrollIntoView({ behavior: "smooth" });
    }
  };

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
            Selecciona tu prenda preferida, elige tu talla y completa el formulario de pago rápido y seguro.
          </p>
        </div>

        {/* Product Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STORE_PRODUCTS.map((product) => {
            const isSelected = product.id === selectedProductId;
            return (
              <div
                key={product.id}
                className={cn(
                  "kit-card rounded-[var(--radius-card)] overflow-hidden border transition-all duration-300 flex flex-col justify-between",
                  isSelected
                    ? "border-accent shadow-[0_0_25px_rgba(196,242,48,0.15)] bg-card"
                    : "border-border bg-card hover:border-accent/50"
                )}
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Media
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    {product.price && (
                      <span className="absolute top-3 left-3 bg-accent text-accent-foreground font-serif text-sm font-bold px-3 py-1 rounded-[var(--radius)] shadow-md tracking-wider">
                        {product.price}
                      </span>
                    )}
                    <span className="absolute top-3 right-3 bg-background/90 text-foreground font-serif text-xs px-2.5 py-1 rounded-[var(--radius)] border border-border uppercase tracking-wider font-bold">
                      {product.meta}
                    </span>
                  </div>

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
                    onClick={() => handleSelectProduct(product)}
                    className={cn(
                      "w-full py-3 text-sm font-serif uppercase tracking-wider flex items-center justify-center gap-2",
                      isSelected ? "btn-primary" : "btn-secondary"
                    )}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <NickhoRollLabel text={isSelected ? (product.price ? `Seleccionado (${product.price})` : "Seleccionado") : (product.price ? `Comprar • ${product.price}` : "Comprar")} />
                  </button>
                </div>
              </div>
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

              {/* Product Summary Box inside Checkout */}
              <div className="p-4 rounded-[var(--radius-card)] bg-muted/60 border border-border space-y-4">
                <h4 className="text-xs font-serif uppercase tracking-widest text-accent font-bold">
                  Resumen de tu Pedido:
                </h4>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedProduct.imageSrc}
                      alt={selectedProduct.imageAlt}
                      className="w-16 h-16 object-cover rounded-[var(--radius)] border border-border shrink-0"
                    />
                    <div>
                      <h5 className="font-serif text-foreground uppercase text-base">{selectedProduct.title}</h5>
                      <p className="text-xs text-muted-foreground">{selectedProduct.meta}</p>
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
    </section>
  );
}
