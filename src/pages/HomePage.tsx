import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="VIBE GUA: Ropa con Actitud"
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
          imageSrc="https://img.b2bpic.net/free-photo/fine-art_1122-2028.jpg"
          imageAlt="colorful patterned headwrap"
          primaryButton={{
            text: "Explorar ropa",
            href: "#services"
          }}
          secondaryButton={{
            text: "Preguntas",
            href: "#faq-highlight-rows"
          }}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Vive la esencia de VIBE GUA"
          items={[
            {
              title: "Chaqueta Denim Urbana",
              description: "Confeccionada a mano con acabados duraderos y actitud callejera única.",
              meta: "Edición limitada",
              href: "#home",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-redhead-girl-wearing-trendy-clothes-with-wireless-headphones-holding-takeaway-coffee-outside-cafe_613910-17706.jpg",
              imageAlt: "Portrait of a redhead girl wearing trendy clothes with wireless headphones holding takeaway coffee outside the cafe."
            },
            {
              title: "Polera Oversize VIBE",
              description: "Algodón cien por ciento orgánico con corte holgado y diseño minimalista.",
              meta: "100% orgánico",
              href: "#home",
              imageSrc: "https://img.b2bpic.net/free-photo/upset-european-man-white-shirt-with-tattooed-arms-sitting-outdoors_181624-59916.jpg",
              imageAlt: "Upset European man in a white shirt with tattooed arms sitting outdoors"
            },
            {
              title: "Gorros y Accesorios Street",
              description: "Detalles artesanales que completan tu estilo urbano diario con autenticidad.",
              meta: "Diseño exclusivo",
              href: "#home",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-casual-hipster-girl-cap-jeans-wear-against-large-graffiti-wall_627829-7731.jpg",
              imageAlt: "Stylish casual hipster girl in cap and jeans wear against large graffiti wall"
            },
            {
              title: "Colección Edición Arte",
              description: "Piezas únicas pintadas a mano inspiradas en el arte urbano contemporáneo.",
              meta: "12+ diseños",
              href: "#home",
              imageSrc: "https://img.b2bpic.net/free-photo/young-stylish-skateboarder-black-hoodie-cap-sits-ramp-skatepark-summer-time_613910-20869.jpg",
              imageAlt: "Young stylish skateboarder in a black hoodie and cap sits on the ramp in the skatepark in the summer time"
            },
            {
              title: "Conjuntos Urbanos Unisex",
              description: "Prendas cómodas con estilo propio y materiales de alta calidad artesanal.",
              meta: "Estilo propio",
              href: "#home",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-interracial-young-couple-wearing-sunglasses-standing-staircase-looking-each-other_23-2148151901.jpg",
              imageAlt: "Modern interracial young couple wearing sunglasses standing on staircase looking at each other"
            }
          ]}
          viewText="Ver"
        />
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
              title: "¿Qué materiales utilizan en las prendas?",
              description: "Trabajamos con materiales 100% orgánicos y técnicas artesanales de confección."
            }
          ]}
        />
      </div>
    </>
  );
}
