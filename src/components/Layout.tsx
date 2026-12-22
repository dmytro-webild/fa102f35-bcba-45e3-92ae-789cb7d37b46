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
              name: "Tienda",
              href: "#productos"
            },
            {
              name: "Registro Drops",
              href: "#registro-drops"
            },
            {
              name: "Formulario de Pago",
              href: "#checkout-form"
            },
            {
              name: "Preguntas Frecuentes",
              href: "#faq-highlight-rows"
            },
            {
              name: "Contacto",
              href: "#contacto"
            }
          ]}
          cta={{
            text: "Ir a la Tienda »",
            href: "#productos"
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
                  text: "Tienda & Productos",
                  href: "#productos"
                },
                {
                  text: "Registro & Drops VIP",
                  href: "#registro-drops"
                },
                {
                  text: "Formulario de Pago",
                  href: "#checkout-form"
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
                  text: "Instagram vibegua",
                  href: "#"
                },
                {
                  text: "Facebook vibegua",
                  href: "#"
                },
                {
                  text: "TikTok   vibegua",
                  href: "#"
                }
              ]
            },
            {
              title: "Contacto Directo",
              links: [
                {
                  text: "vibegua@icloud.com",
                  href: "mailto:VIBEGUA@icloud.com"
                },
                {
                  text: "Escribir un Mensaje +1305 345 7818",
                  href: "#contacto"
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
