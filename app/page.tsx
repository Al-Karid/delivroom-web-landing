"use client";

import {
  FiMapPin,
  FiCheckCircle,
  FiTag,
  FiMessageCircle,
  FiDownload,
  FiArrowRight,
} from "react-icons/fi";
import {
  SiGoogleplay,
  SiApple,
} from "react-icons/si";
import { MdCalendarToday } from "react-icons/md";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.revalys.delivroom&hl=en";

const features = [
  {
    icon: <FiMapPin className="w-7 h-7 text-[#E29D4F]" />,
    title: "Suivi en temps réel",
    description:
      "Suivez votre livraison à chaque étape, du départ jusqu'à la destination finale.",
  },
  {
    icon: <FiCheckCircle className="w-7 h-7 text-[#E29D4F]" />,
    title: "Transporteurs vérifiés",
    description:
      "Tous nos transporteurs sont vérifiés et évalués pour garantir la sécurité de vos colis.",
  },
  {
    icon: <FiTag className="w-7 h-7 text-[#E29D4F]" />,
    title: "Tarifs transparents",
    description:
      "Obtenez un prix clair et juste avant de confirmer votre livraison. Aucun frais caché.",
  },
  {
    icon: <FiMessageCircle className="w-7 h-7 text-[#E29D4F]" />,
    title: "Support réactif",
    description:
      "Notre équipe est disponible pour vous aider à chaque moment de votre livraison.",
  },
];

const steps = [
  {
    step: "01",
    title: "Créez votre annonce",
    description:
      "Décrivez votre colis, l'adresse de départ et la destination.",
  },
  {
    step: "02",
    title: "Recevez des offres",
    description:
      "Des transporteurs qualifiés vous soumettent leurs propositions.",
  },
  {
    step: "03",
    title: "Choisissez & livrez",
    description:
      "Sélectionnez la meilleure offre et suivez votre livraison en direct.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-full font-sans bg-white text-[#171717]">
      {/* ── NAV ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#F1DBC3]/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight">
            <span style={{ color: "#E29D4F" }}>Deliv</span>room
          </span>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#E29D4F" }}
          >
            Télécharger l&apos;app
          </a>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* ── HERO ── */}
        <section
          className="relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #FEF7F0 0%, #FDF1E7 60%, #fff 100%)" }}
        >
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="flex flex-col gap-6 animate-fade-up">
              <span
                className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
                style={{ backgroundColor: "#FBE4CC", color: "#C2761A" }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "#E29D4F" }}
                />
                Disponible sur Android
              </span>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-[#171717]">
                Livrez malin,{" "}
                <span style={{ color: "#E29D4F" }}>livrez Delivroom</span>
              </h1>
              <p className="text-lg text-[#616161] leading-relaxed max-w-md">
                Connectez clients et transporteurs pour des livraisons simples,
                rapides et fiables — partout où vous êtes.
              </p>

              {/* Download buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {/* Google Play */}
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl text-white font-medium transition-transform hover:scale-105 active:scale-95 shadow-md"
                  style={{ backgroundColor: "#171717" }}
                >
                  <SiGoogleplay size={22} />
                  <div className="flex flex-col leading-tight text-left">
                    <span className="text-[10px] opacity-80">Disponible sur</span>
                    <span className="text-sm font-semibold">Google Play</span>
                  </div>
                </a>

                {/* App Store — coming soon */}
                <div
                  className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl font-medium border-2 cursor-not-allowed opacity-60"
                  style={{ borderColor: "#E0E0E0", color: "#9E9E9E" }}
                  title="Bientôt disponible"
                >
                  <SiApple size={22} />
                  <div className="flex flex-col leading-tight text-left">
                    <span className="text-[10px]">Bientôt sur</span>
                    <span className="text-sm font-semibold">App Store</span>
                  </div>
                </div>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2">
                  {["#E29D4F", "#C2761A", "#F9C989", "#D68934"].map(
                    (color, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: color }}
                      >
                        {["A", "B", "C", "D"][i]}
                      </div>
                    )
                  )}
                </div>
                <p className="text-sm text-[#757575]">
                  Rejoignez des milliers d&apos;utilisateurs satisfaits
                </p>
              </div>
            </div>

            {/* Right — phone mockup */}
            <div className="relative flex justify-center items-center">
              <div
                className="absolute w-72 h-72 rounded-full opacity-20"
                style={{ background: "radial-gradient(circle, #E29D4F, transparent 70%)" }}
              />
              <div className="relative animate-float">
                <div
                  className="w-56 h-[480px] rounded-[40px] shadow-2xl flex flex-col overflow-hidden border-4 border-white"
                  style={{ background: "linear-gradient(160deg, #FEF7F0, #FBE4CC)" }}
                >
                  {/* Phone top bar */}
                  <div className="flex items-center justify-between px-5 py-3" style={{ backgroundColor: "#E29D4F" }}>
                    <span className="text-white font-bold text-sm">Delivroom</span>
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
                      <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
                      <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
                    </div>
                  </div>
                  {/* Mock content */}
                  <div className="flex flex-col gap-3 p-4 flex-1">
                    <div className="rounded-xl p-3 bg-white shadow-sm">
                      <div className="text-[10px] text-[#757575]">Livraison en cours</div>
                      <div className="text-sm font-semibold text-[#171717] mt-0.5">Colis #DR-2481</div>
                      <div className="mt-2 h-1.5 rounded-full bg-[#F1DBC3]">
                        <div className="h-full w-2/3 rounded-full" style={{ backgroundColor: "#E29D4F" }} />
                      </div>
                      <div className="text-[10px] text-[#9E9E9E] mt-1">En route — 12 min restants</div>
                    </div>
                    {[1, 2].map((n) => (
                      <div key={n} className="rounded-xl p-3 bg-white shadow-sm flex gap-3 items-center">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "#FBE4CC" }}>
                          <FiCheckCircle size={16} color="#E29D4F" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#171717]">Offre disponible</div>
                          <div className="text-[10px] text-[#9E9E9E]">Transporteur à 2.3 km</div>
                        </div>
                        <div className="ml-auto text-xs font-bold" style={{ color: "#E29D4F" }}>3 500 F</div>
                      </div>
                    ))}
                    <div className="rounded-xl p-3 mt-auto" style={{ backgroundColor: "#E29D4F" }}>
                      <div className="text-white text-xs font-semibold text-center">+ Nouvelle livraison</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Wave divider */}
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-white"
            style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }}
          />
        </section>

        {/* ── FEATURES ── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#171717]">
                Pourquoi choisir{" "}
                <span style={{ color: "#E29D4F" }}>Delivroom</span> ?
              </h2>
              <p className="mt-4 text-[#757575] text-lg max-w-xl mx-auto">
                Une application pensée pour faciliter chaque étape de vos livraisons.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="flex flex-col gap-4 p-6 rounded-2xl border border-[#F1DBC3] hover:shadow-lg transition-shadow"
                  style={{ backgroundColor: "#FAFAFA" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: "#FEF7F0" }}
                  >
                    {f.icon}
                  </div>
                  <h3 className="font-semibold text-[#171717]">{f.title}</h3>
                  <p className="text-sm text-[#757575] leading-relaxed">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="py-24" style={{ backgroundColor: "#FEF7F0" }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#171717]">
                Comment ça marche ?
              </h2>
              <p className="mt-4 text-[#757575] text-lg max-w-xl mx-auto">
                Trois étapes simples pour envoyer ou recevoir un colis.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((s, i) => (
                <div key={s.step} className="relative flex flex-col gap-4">
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div
                      className="hidden md:block absolute top-8 left-[calc(50%+2rem)] right-0 h-0.5 -translate-y-1/2"
                      style={{ background: "linear-gradient(90deg, #E29D4F, #FBE4CC)" }}
                    />
                  )}
                  <div className="flex flex-col items-center text-center gap-4">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md"
                      style={{ backgroundColor: "#E29D4F" }}
                    >
                      {s.step}
                    </div>
                    <h3 className="font-semibold text-lg text-[#171717]">
                      {s.title}
                    </h3>
                    <p className="text-sm text-[#757575] leading-relaxed max-w-xs">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DOWNLOAD CTA ── */}
        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-8">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
              style={{ backgroundColor: "#E29D4F" }}
            >
              <MdCalendarToday size={32} color="white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#171717]">
              Prêt à simplifier vos livraisons ?
            </h2>
            <p className="text-lg text-[#757575] max-w-xl">
              Téléchargez Delivroom dès maintenant et rejoignez une communauté
              de clients et transporteurs qui font confiance à notre plateforme.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl text-white font-medium transition-transform hover:scale-105 active:scale-95 shadow-lg"
                style={{ backgroundColor: "#171717" }}
              >
                <SiGoogleplay size={24} />
                <div className="flex flex-col leading-tight text-left">
                  <span className="text-xs opacity-80">Disponible sur</span>
                  <span className="font-semibold">Google Play</span>
                </div>
              </a>

              <div
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl font-medium border-2 cursor-not-allowed opacity-50"
                style={{ borderColor: "#E0E0E0", color: "#9E9E9E" }}
              >
                <SiApple size={24} />
                <div className="flex flex-col leading-tight text-left">
                  <span className="text-xs">Bientôt sur</span>
                  <span className="font-semibold">App Store</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        className="py-10 border-t"
        style={{ borderColor: "#F1DBC3", backgroundColor: "#FAFAFA" }}
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-lg font-bold">
            <span style={{ color: "#E29D4F" }}>Deliv</span>room
          </span>
          <p className="text-sm text-[#9E9E9E]">
            © {new Date().getFullYear()} Delivroom. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-[#757575]">
            <a href="#" className="hover:text-[#E29D4F] transition-colors">
              Confidentialité
            </a>
            <a href="#" className="hover:text-[#E29D4F] transition-colors">
              Conditions
            </a>
            <a href="#" className="hover:text-[#E29D4F] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
