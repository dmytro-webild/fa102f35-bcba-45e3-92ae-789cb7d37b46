import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="columns">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="VIBE GUA"
          navItems={[
            {
              name: "Inicio",
              href: "#home"
            },
            {
              name: "Colección",
              href: "#services"
            },
            {
              name: "Preguntas Frecuentes",
              href: "#faq-highlight-rows"
            }
          ]}
          cta={{
            text: "Ver Colección »",
            href: "#services"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "TikTok",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="VIBE GUA"
          columns={[
            {
              title: "Navegación",
              links: [
                {
                  text: "Inicio",
                  href: "#home"
                },
                {
                  text: "Esencia y Estilo",
                  href: "#services"
                },
                {
                  text: "Preguntas Frecuentes",
                  href: "#faq-highlight-rows"
                }
              ]
            },
            {
              title: "Redes Sociales",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Facebook",
                  href: "#"
                },
                {
                  text: "TikTok",
                  href: "#"
                }
              ]
            },
            {
              title: "Contacto",
              links: [
                {
                  text: "hola@vibegua.com",
                  href: "mailto:hola@vibegua.com"
                },
                {
                  text: "Call us",
                  href: "#faq-highlight-rows"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 VIBE GUA. Ropa urbana artesanal con actitud.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Política de Privacidad",
              href: "#"
            },
            {
              text: "Términos del Servicio",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
