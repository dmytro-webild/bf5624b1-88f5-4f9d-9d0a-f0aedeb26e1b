import { useEffect, useRef } from "react";
import MarkerText from "@/components/kit/MarkerText";
import { useSiteForm } from "@/components/kit/submitForm";
import { Send, CheckCircle2, AlertCircle, Loader2, Instagram, Linkedin } from "lucide-react";

type ContactSpotlightRoomProps = {
  label: string;
  title: string;
  description: string;
  email?: string;
  cta?: { text: string; href: string };
  roomSrc: string;
  roomAlt: string;
};

const SPOT_FLOOR = 0.3;
const SPOT_STOPS = [0, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.7, 1];
const SPOT_FOLLOW = 0.16;
const spotFactor = (t: number) => SPOT_FLOOR + (1 - SPOT_FLOOR) * Math.pow(1 - Math.min(1, t), 4);

const ContactSpotlightRoom = ({ label, title, description, email, roomSrc, roomAlt }: ContactSpotlightRoomProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const form = useSiteForm();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const room = new Image();
    room.decoding = "async";
    let dirty = true;
    room.onload = () => (dirty = true);
    room.src = roomSrc;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let spotOn = finePointer.matches;
    const onPointerType = () => {
      spotOn = finePointer.matches;
      dirty = true;
    };
    finePointer.addEventListener("change", onPointerType);

    let width = 1;
    let height = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const spot = { x: NaN, y: NaN };
    const aim = { x: NaN, y: NaN };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visible) return;
      const r = section.getBoundingClientRect();
      aim.x = e.clientX - r.left;
      aim.y = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(section);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const ratio = Math.min(3, (now - last) / (1000 / 60));
      last = now;
      if (!visible) return;

      if (Number.isNaN(spot.x)) {
        spot.x = width / 2;
        spot.y = height / 2;
      }
      if (!Number.isNaN(aim.x)) {
        const k = 1 - Math.pow(1 - SPOT_FOLLOW, ratio);
        const dx = (aim.x - spot.x) * k;
        const dy = (aim.y - spot.y) * k;
        spot.x += dx;
        spot.y += dy;
        if (spotOn && Math.abs(dx) + Math.abs(dy) > 0.01) dirty = true;
      }
      if (!dirty) return;
      dirty = false;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
      if (room.complete && room.naturalWidth > 0) {
        const s = Math.max(width / room.naturalWidth, height / room.naturalHeight);
        const w = room.naturalWidth * s;
        const h = room.naturalHeight * s;
        ctx.drawImage(room, (width - w) / 2, (height - h) / 2, w, h);
      }

      if (spotOn) {
        const reach = height;
        const shade = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        const glint = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        for (const t of SPOT_STOPS) {
          const v = Math.round(255 * spotFactor(t));
          shade.addColorStop(t, `rgb(${v},${v},${v})`);
          glint.addColorStop(t, `rgba(255,255,255,${(0.045 * Math.pow(1 - t, 2)).toFixed(4)})`);
        }
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = glint;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      finePointer.removeEventListener("change", onPointerType);
      ro.disconnect();
      io.disconnect();
    };
  }, [roomSrc]);

  return (
    <section ref={sectionRef} className="relative min-h-svh w-full overflow-hidden bg-black text-white py-28 md:py-40 px-6 md:px-12 flex flex-col items-center justify-center" aria-label={label}>
      <canvas ref={canvasRef} role="img" aria-label={roomAlt} className="absolute inset-0 size-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-2xl flex flex-col items-center gap-6 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-white/50">{label}</p>
        <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-tight">
          {title}
        </MarkerText>
        <p className="max-w-md text-base text-white/60 md:text-lg">{description}</p>

        <div className="relative w-full mt-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075),inset_0_0_5vw_rgba(255,255,255,0.05)] bg-[radial-gradient(140%_107%_at_50%_10%,transparent_40%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.1)_100%)] transition-colors duration-500 hover:border-white/20 text-left">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-position:center] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
          <div className="relative z-10">
            {form.sent ? (
              <div className="flex flex-col items-center justify-center text-center py-8 gap-3">
                <div className="rounded-full bg-emerald-500/15 border border-emerald-500/20 p-3 text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-platinum font-(family-name:--font-heading) text-2xl tracking-tight text-white">Message received!</h3>
                <p className="text-sm text-white/60 max-w-md">
                  Thank you for reaching out. We reply within one working day.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-5">
                {form.honeypot}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/35 focus:bg-white/[0.08] focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder=""
                      className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/35 focus:bg-white/[0.08] focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                    Project details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about the site you want people to fall into..."
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/35 focus:bg-white/[0.08] focus:outline-none transition-colors duration-300 resize-none"
                  />
                </div>

                <div className="flex items-start gap-3 py-1">
                  <input
                    id="contact-consent"
                    name="consent"
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border border-white/20 bg-white/10 accent-white text-black focus:ring-1 focus:ring-white/50 cursor-pointer"
                  />
                  <label htmlFor="contact-consent" className="text-xs text-white/60 leading-relaxed cursor-pointer select-none">
                    I agree to the processing of my details and consent to Webnox Studios contacting me regarding my project inquiry.
                  </label>
                </div>

                {form.failed && (
                  <div className="flex items-center gap-2 text-rose-400 text-xs bg-rose-500/10 border border-rose-500/20 p-3.5 rounded-2xl">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{form.error || "Could not send message. Please try again."}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                  >
                    {form.sending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="text-xs font-mono text-white/50 hover:text-white transition-colors duration-300"
                    >
                      or email {email}
                    </a>
                  )}
                </div>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 pt-6 mt-6 border-t border-white/10">
              <span className="text-xs font-mono text-white/40 uppercase tracking-wider">Follow Webnox:</span>
              <a
                href="https://www.instagram.com/webnoxstudios?knvt=MWtzbm9tMXhpMTRveA%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/80 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5 text-pink-400" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/company/webnoxstudios"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/80 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5 text-blue-400" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSpotlightRoom;
