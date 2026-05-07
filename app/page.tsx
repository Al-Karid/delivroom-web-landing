"use client";

import Image from "next/image";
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
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src="/brand/logo.png"
                alt="Delivroom"
                width={40}
                height={40}
              />
            </div>
            <span className="text-lg font-bold tracking-tight hidden sm:inline">
              <span style={{ color: "#E29D4F" }}>Deliv</span>room
            </span>
          </div>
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

            {/* Right — hero illustration */}
            <div className="relative flex justify-center items-center">
              <div
                className="absolute w-72 h-72 rounded-full opacity-20"
                style={{ background: "radial-gradient(circle, #E29D4F, transparent 70%)" }}
              />
              <div className="relative animate-float">
                <Image
                  src="/brand/hero.png"
                  alt="Delivroom logistics and delivery platform"
                  width={420}
                  height={350}
                  priority
                  className="drop-shadow-lg"
                />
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
            <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
              {/* Illustration */}
              <div className="flex justify-center">
                <Image
                  src="/brand/boxes.png"
                  alt="Packages and boxes ready for delivery"
                  width={380}
                  height={320}
                  className="drop-shadow-lg"
                />
              </div>
              {/* Text & Steps */}
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#171717] mb-4">
                    Comment ça marche ?
                  </h2>
                  <p className="text-[#757575] text-lg leading-relaxed">
                    Trois étapes simples pour envoyer ou recevoir un colis.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  {steps.map((s, i) => (
                    <div key={s.step} className="relative flex gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-md flex-shrink-0"
                        style={{ backgroundColor: "#E29D4F" }}
                      >
                        {s.step}
                      </div>
                      <div className="flex flex-col gap-2">
                        <h3 className="font-semibold text-[#171717]">
                          {s.title}
                        </h3>
                        <p className="text-sm text-[#757575] leading-relaxed">
                          {s.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── DOWNLOAD CTA ── */}
        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-8">
            <div className="w-20 h-20 rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/brand/logo.png"
                alt="Delivroom app icon"
                width={80}
                height={80}
              />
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
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src="/brand/logo.png"
                alt="Delivroom"
                width={40}
                height={40}
              />
            </div>
            <span className="text-lg font-bold">
              <span style={{ color: "#E29D4F" }}>Deliv</span>room
            </span>
          </div>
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
