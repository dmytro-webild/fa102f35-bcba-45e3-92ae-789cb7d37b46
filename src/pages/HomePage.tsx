import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import LaserFlow from "@/components/showcase/LaserFlow";
import CardWheelSlider from "@/components/animation/CardWheelSlider";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import DitherParticles from "@/components/showcase/DitherParticles";
import StoreCheckoutSection from "@/components/sections/store/StoreCheckoutSection";
import ContactSection from "@/components/sections/contact/ContactSection";
import NewsletterDropsSection from "@/components/sections/newsletter/NewsletterDropsSection";

const FEATURED_ITEMS = [
  {
    title: "Chaqueta Denim Urbana",
    description: "Confeccionada a mano con acabados duraderos y actitud callejera única.",
    meta: "Edición limitada",
    price: "89,90 €",
    href: "#productos",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797918938460-uqiinf1e.png",
    imageAlt: "Chaqueta Denim Urbana VIBE GUA"
  },
  {
    title: "Polera Oversize VIBE",
    description: "Algodón cien por ciento orgánico con corte holgado y diseño minimalista.",
    meta: "100% orgánico",
    price: "34,90 €",
    href: "#productos",
    imageSrc: "https://img.b2bpic.net/free-photo/upset-european-man-white-shirt-with-tattooed-arms-sitting-outdoors_181624-59916.jpg?_wi=2",
    imageAlt: "Polera Oversize VIBE GUA"
  },
  {
    title: "Gorros y Accesorios Street",
    description: "Detalles artesanales que completan tu estilo urbano diario con autenticidad.",
    meta: "Diseño exclusivo",
    price: "24,90 €",
    href: "#productos",
    imageSrc: "https://img.b2bpic.net/free-photo/stylish-casual-hipster-girl-cap-jeans-wear-against-large-graffiti-wall_627829-7731.jpg?_wi=2",
    imageAlt: "Gorros y Accesorios Street VIBE GUA"
  },
  {
    title: "Colección Edición Arte",
    description: "Piezas únicas pintadas a mano inspiradas en el arte urbano contemporáneo.",
    meta: "12+ diseños",
    price: "99,90 €",
    href: "#productos",
    imageSrc: "https://img.b2bpic.net/free-photo/young-stylish-skateboarder-black-hoodie-cap-sits-ramp-skatepark-summer-time_613910-20869.jpg?_wi=2",
    imageAlt: "Colección Edición Arte VIBE GUA"
  },
  {
    title: "Conjuntos Urbanos Unisex",
    description: "Prendas cómodas con estilo propio y materiales de alta calidad artesanal.",
    meta: "Estilo propio",
    price: "79,90 €",
    href: "#productos",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-interracial-young-couple-wearing-sunglasses-standing-staircase-looking-each-other_23-2148151901.jpg?_wi=2",
    imageAlt: "Conjuntos Urbanos Unisex VIBE GUA"
  },
  {
    title: "Pantalón Cargo Streetwear",
    description: "Pantalón cargo estructurado con múltiples bolsillos tácticos y ajuste personalizado.",
    meta: "Resistencia & Estilo",
    price: "59,90 €",
    href: "#productos",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920465355-hfkjyzkj.png?_wi=1",
    imageAlt: "Pantalón Cargo Streetwear VIBE GUA"
  }
];

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="welcome to        vibe gua"
          description="Descubre ropa urbana de calidad artesanal con estilo propio y diseños exclusivos creados para tu día a día."
          stats={[
            {
              value: "100%",
              label: "Orgánico"
            },
            {
              value: "12+",
              label: "Exclusivos"
            },
            {
              value: "500+",
              label: "Clientes"
            }
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920465355-hfkjyzkj.png?_wi=2"
          imageAlt="colorful patterned headwrap"
          primaryButton={{
            text: "Comprar ropa",
            href: "#productos"
          }}
          secondaryButton={{
            text: "Preguntas",
            href: "#faq-highlight-rows"
          }}
        />
      </div>

      <div id="laser-panel" data-webild-section="LaserFlowPanel" data-webild-section-id="LaserFlowPanel-1" data-section="laser-panel">
        <section className="py-[var(--section-space)] bg-background">
          <div className="w-[var(--container)] mx-auto">
            <LaserFlow color="var(--primary)" beam={0.5} followPointer={true}>
              <div className="p-8 md:p-12 card rounded-[var(--radius-card)] border border-border bg-card text-card-foreground flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-xl space-y-4">
                  <h2 className="text-3xl md:text-5xl font-serif text-foreground leading-tight">Panel VIBE GUA</h2>
                  <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                    Explora nuestras prendas con actitud. El haz de luz resalta la artesanía y el diseño exclusivo confeccionado en nuestros talleres locales.
                  </p>
                  <div className="pt-2">
                    <a href="#productos" className="btn-primary inline-flex">
                      <NickhoRollLabel text="Comprar colección" />
                    </a>
                  </div>
                </div>
                <div className="w-full md:w-1/3 aspect-video rounded-[var(--radius-image)] overflow-hidden relative border border-border shrink-0">
                  <DitherParticles
                    imageSrc="https://storage.googleapis.com/webild/users/user_3NoZuYFObc1pmqrqeqs0H6Ell9O/uploaded-1797920594693-6z8tutdh.png"
                    imageAlt="VIBE GUA fashion"
                    dotColor="var(--primary)"
                    backgroundColor="var(--card)"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </LaserFlow>
          </div>
        </section>
      </div>

      <div id="card-wheel" data-webild-section="CardWheelSection" data-webild-section-id="CardWheelSection-1" data-section="card-wheel">
        <section className="py-[var(--section-space)] bg-background overflow-hidden">
          <div className="w-[var(--container)] mx-auto text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground">Colección Urbana en Círculo</h2>
            <p className="text-muted-foreground text-balance max-w-xl mx-auto mt-2 text-[length:var(--text-body)]">
              Desliza las tarjetas en círculo para descubrir los diseños exclusivos de VIBE GUA.
            </p>
          </div>
          <CardWheelSlider items={FEATURED_ITEMS} />
        </section>
      </div>

      {/* Main Store & Payment Form Section */}
      <div id="tienda" data-webild-section="StoreCheckoutSection" data-webild-section-id="StoreCheckoutSection-1" data-section="tienda">
        <StoreCheckoutSection />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Vive la esencia de VIBE GUA"
          items={FEATURED_ITEMS}
          viewText="Comprar"
        />
      </div>

      {/* Drops & Discounts Newsletter Subscription Section */}
      <div id="registro-drops" data-webild-section="NewsletterDropsSection" data-webild-section-id="NewsletterDropsSection-1" data-section="registro-drops">
        <NewsletterDropsSection />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Preguntas frecuentes"
          ariaLabel="Preguntas frecuentes de VIBE GUA"
          items={[
            {
              title: "¿Cuáles son los tiempos de envío?",
              description: "Enviamos a todo el país en un plazo de 3 a 5 días hábiles."
            },
            {
              title: "¿Dónde se producen las prendas?",
              description: "Nuestras prendas son orgullosamente confeccionadas en talleres locales."
            },
            {
              title: "¿Ofrecen devoluciones?",
              description: "Sí, aceptamos cambios dentro de los primeros 15 días posteriores a la compra."
            },
            {
              title: "¿Qué métodos de pago aceptan?",
              description: "Aceptamos tarjeta de crédito/débito, Bizum, transferencia bancaria y PayPal a través de nuestro formulario de pago seguro."
            }
          ]}
        />
      </div>

      {/* Direct Contact Form Section */}
      <div id="contacto-section" data-webild-section="ContactSection" data-webild-section-id="ContactSection-1" data-section="contacto-section">
        <ContactSection />
      </div>
    </>
  );
}
