import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useSiteForm } from "@/components/kit/submitForm";
import { Bell, Flame, Tag, Sparkles, CheckCircle2, ShieldCheck, Mail, ArrowRight } from "lucide-react";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";

const EXPO = [0.16, 1, 0.3, 1] as const;

export default function NewsletterDropsSection() {
  const form = useSiteForm();
  const reduce = useReducedMotion();
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "Nuevos Drops",
    "Descuentos Exclusivos"
  ]);

  const toggleTopic = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter((t) => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  return (
    <section id="registro-drops" className="py-[var(--section-space)] bg-background relative overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-[var(--container)] mx-auto relative z-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: EXPO }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left Column: Information & VIP Benefits */}
          <div className="lg:col-span-5 kit-card rounded-[var(--radius-card)] bg-card border border-border p-8 md:p-10 flex flex-col justify-between space-y-8 shadow-lg">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-serif uppercase tracking-widest">
                <Bell className="w-3.5 h-3.5 text-accent animate-pulse" /> Club VIBE GUA Drops
              </div>

              <h2 className="text-[length:var(--text-h2)] md:text-[length:var(--text-h1)] font-serif text-foreground uppercase tracking-tight leading-tight">
                No Te Pierdas Ningún Launch
              </h2>

              <p className="text-muted-foreground text-[length:var(--text-body)] leading-relaxed">
                Nuestras prendas son de producción limitada y artesanal. Regístrate hoy para recibir alertas instantáneas cuando abramos un nuevo drop o lancemos descuentos exclusivos.
              </p>

              {/* VIP Benefits List */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-3.5 rounded-[var(--radius)] bg-background/60 border border-border/80">
                  <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Tag className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground font-serif uppercase tracking-wider">Descuentos Exclusivos</h4>
                    <p className="text-xs text-muted-foreground leading-normal mt-0.5">Recibe cupones y ofertas especiales al confirmar tu registro.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-[var(--radius)] bg-background/60 border border-border/80">
                  <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground font-serif uppercase tracking-wider">Acceso Anticipado VIP</h4>
                    <p className="text-xs text-muted-foreground leading-normal mt-0.5">Entra a la tienda antes del público general en cada nuevo drop.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-[var(--radius)] bg-background/60 border border-border/80">
                  <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground font-serif uppercase tracking-wider">Ediciones Únicas y Promos</h4>
                    <p className="text-xs text-muted-foreground leading-normal mt-0.5">Alertas directas en tu correo sin spam, solo novedades reales.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center gap-2.5 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
              <span>Tus datos están seguros. Puedes darte de baja en cualquier momento.</span>
            </div>
          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7 kit-card rounded-[var(--radius-card)] bg-card border border-border p-8 md:p-10 flex flex-col justify-center shadow-lg relative">
            
            {form.sent ? (
              <div className="py-12 px-6 text-center space-y-6 bg-accent/10 border border-accent/40 rounded-[var(--radius-card)] my-auto">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-[length:var(--text-h2)] font-serif text-foreground uppercase tracking-tight">
                    ¡Te Has Registrado Con Éxito!
                  </h3>
                  <p className="text-muted-foreground text-[length:var(--text-body)] max-w-md mx-auto">
                    Gracias por sumarte al Club VIBE GUA. Muy pronto recibirás notificaciones sobre nuestros próximos lanzamientos y cupones de descuento.
                  </p>
                </div>
                <div className="pt-2">
                  <a href="#productos" className="btn-primary inline-flex px-6 py-2.5 text-xs uppercase tracking-wider font-serif">
                    <NickhoRollLabel text="Explorar Colección Actual" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="space-y-6 my-auto">
                {form.honeypot}

                <div className="space-y-2">
                  <span className="text-xs font-serif uppercase tracking-wider text-accent font-bold">Únete Ahora</span>
                  <h3 className="text-[length:var(--text-h2)] font-serif text-foreground uppercase tracking-tight">
                    Registro de Notificaciones & Drops
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Selecciona lo que deseas recibir y déjanos tu correo para mantenerte al día.
                  </p>
                </div>

                {/* Topics / Preferences selection */}
                <div className="space-y-2">
                  <label className="text-xs font-serif uppercase tracking-wider text-muted-foreground block">
                    ¿Qué notificaciones deseas recibir?
                  </label>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      { id: "Nuevos Drops", label: "🔥 Nuevos Drops de Ropa" },
                      { id: "Descuentos Exclusivos", label: "🏷️ Descuentos & Ofertas" },
                      { id: "Acceso VIP", label: "⚡ Acceso Anticipado VIP" },
                      { id: "Ediciones Limitadas", label: "🎨 Ediciones Limitadas" }
                    ].map((topic) => {
                      const isSelected = selectedTopics.includes(topic.id);
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => toggleTopic(topic.id)}
                          className={`px-3.5 py-2 rounded-[var(--radius-button)] text-xs font-serif uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                            isSelected
                              ? "bg-accent text-accent-foreground border-accent font-bold shadow-sm"
                              : "bg-background/80 text-muted-foreground border-border hover:border-accent/50"
                          }`}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>
                  {/* Hidden input to pass selected topics to submitForm */}
                  <input
                    type="hidden"
                    name="preferencias_notificacion"
                    value={selectedTopics.join(", ")}
                  />
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="registro_nombre" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                      Tu Nombre *
                    </label>
                    <input
                      type="text"
                      id="registro_nombre"
                      name="nombre"
                      required
                      placeholder="Ej. Carlos Mendoza"
                      className="w-full bg-background border border-border rounded-[var(--radius)] px-4 py-3 text-sm text-foreground focus:border-accent outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="registro_email" className="text-xs font-serif uppercase tracking-wider text-muted-foreground">
                      Tu Correo Electrónico *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="registro_email"
                        name="email"
                        required
                        placeholder=""
                        className="w-full bg-background border border-border rounded-[var(--radius)] pl-10 pr-4 py-3 text-sm text-foreground focus:border-accent outline-none transition-colors"
                      />
                      <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>

                {/* Consent checkbox */}
                <div className="flex items-start gap-3 pt-1">
                  <input
                    type="checkbox"
                    id="registro_acepto"
                    name="acepto_notificaciones"
                    required
                    defaultChecked
                    className="mt-1 accent-accent h-4 w-4 rounded border-border cursor-pointer"
                  />
                  <label htmlFor="registro_acepto" className="text-xs text-muted-foreground leading-snug cursor-pointer">
                    Acepto recibir correos electrónicos sobre nuevos drops de ropa, descuentos y promociones exclusivas de VIBE GUA.
                  </label>
                </div>

                {form.failed && (
                  <div className="p-4 rounded-[var(--radius)] bg-destructive/10 border border-destructive/40 text-destructive text-sm space-y-1">
                    <p className="font-bold font-serif uppercase">Error al completar el registro</p>
                    <p className="text-xs">{form.error || "Hubo un problema al procesar tu solicitud. Por favor intenta de nuevo."}</p>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full btn-primary py-3.5 px-6 text-sm font-serif uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 shadow-md cursor-pointer"
                  >
                    {form.sending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        Registrando correo...
                      </>
                    ) : (
                      <>
                        <NickhoRollLabel text="Registrarme para Notificaciones y Drops" />
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>

        </motion.div>
      </div>
    </section>
  );
}
