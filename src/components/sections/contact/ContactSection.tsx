import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";

export default function ContactSection() {
  const form = useSiteForm();

  return (
    <section id="contacto" className="py-[var(--section-space)] bg-deep text-deep-foreground relative">
      <div className="w-[var(--container)] mx-auto">
        <div className="max-w-4xl mx-auto kit-card rounded-[var(--radius-card)] bg-card text-card-foreground border border-border p-8 md:p-12 space-y-8 shadow-xl">
          
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-serif uppercase tracking-widest">
              <Mail className="w-3.5 h-3.5 text-accent" /> Contacto Directo VIBE GUA
            </div>
            <h2 className="text-[length:var(--text-h2)] md:text-[length:var(--text-h1)] font-serif text-foreground uppercase tracking-tight leading-tight">
              ¿Tienes Dudas o Consultas?
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body)] leading-relaxed">
              Escríbenos para pedidos personalizados, dudas de tallas o información adicional. Recibirás respuesta directa en <strong className="text-foreground">VIBEGUA@icloud.com</strong>.
            </p>
          </div>

          {form.sent ? (
            <div className="py-8 px-6 text-center space-y-4 bg-accent/10 border border-accent/40 rounded-[var(--radius-card)]">
              <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto shadow">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-[length:var(--text-h3)] font-serif text-foreground uppercase">¡Mensaje Enviado con Éxito!</h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Gracias por ponerte en contacto. Nos comunicaremos contigo a la brevedad a través de <strong className="text-foreground">VIBEGUA@icloud.com</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="space-y-6">
              {form.honeypot}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contacto_nombre" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                    Tu Nombre *
                  </label>
                  <input
                    type="text"
                    id="contacto_nombre"
                    name="nombre"
                    required
                    placeholder="Nombre completo"
                    className="w-full bg-background border border-border rounded-[var(--radius)] px-4 py-2.5 text-sm text-foreground focus:border-accent outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contacto_email" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                    Tu Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    id="contacto_email"
                    name="email"
                    required
                    placeholder=""
                    className="w-full bg-background border border-border rounded-[var(--radius)] px-4 py-2.5 text-sm text-foreground focus:border-accent outline-none transition-colors"
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label htmlFor="contacto_asunto" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                    Asunto
                  </label>
                  <input
                    type="text"
                    id="contacto_asunto"
                    name="asunto"
                    placeholder="Consulta sobre prenda, envío o pedido"
                    className="w-full bg-background border border-border rounded-[var(--radius)] px-4 py-2.5 text-sm text-foreground focus:border-accent outline-none transition-colors"
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label htmlFor="contacto_mensaje" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                    Mensaje *
                  </label>
                  <textarea
                    id="contacto_mensaje"
                    name="mensaje"
                    required
                    rows={4}
                    placeholder="Escribe aquí tu consulta o mensaje..."
                    className="w-full bg-background border border-border rounded-[var(--radius)] px-4 py-2.5 text-sm text-foreground focus:border-accent outline-none resize-none transition-colors"
                  />
                </div>
              </div>

              {form.failed && (
                <div className="p-4 rounded-[var(--radius)] bg-destructive/10 border border-destructive/40 text-destructive text-sm space-y-1">
                  <p className="font-bold font-serif uppercase">Error al enviar el mensaje</p>
                  <p className="text-xs">{form.error || "Hubo un error al enviar tu mensaje. Por favor intenta de nuevo."}</p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-serif uppercase tracking-wider">
                  <MessageSquare className="w-4 h-4 text-accent" />
                  Contacto: VIBEGUA@icloud.com
                </div>

                <button
                  type="submit"
                  disabled={form.sending}
                  className="w-full sm:w-auto btn-primary px-8 py-3 text-sm font-serif uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {form.sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <NickhoRollLabel text="Enviar Mensaje" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}
