const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.revalys.delivroom&hl=en";

const features = [
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
        <path
          d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"
          fill="#E29D4F"
        />
      </svg>
    ),
    title: "Suivi en temps réel",
    description:
      "Suivez votre livraison à chaque étape, du départ jusqu'à la destination finale.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
        <path
          d="M17 8C8 10 5.9 16.17 3.82 19.54L5.71 21l1-1.5A4.68 4.68 0 0 0 8 20c4 0 4-2 8-2s4 2 8 2v-2c-4 0-4-2-8-2a12.81 12.81 0 0 0-3.06.38C9.2 13.48 11.2 10.88 17 10V8z"
          fill="#E29D4F"
        />
      </svg>
    ),
    title: "Transporteurs vérifiés",
    description:
      "Tous nos transporteurs sont vérifiés et évalués pour garantir la sécurité de vos colis.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
        <path
          d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L12 15.45 7.77 18l1.12-4.81-3.73-3.23 4.92-.42L12 5l1.92 4.53 4.92.42-3.73 3.23L16.23 18z"
          fill="#E29D4F"
        />
      </svg>
    ),
    title: "Tarifs transparents",
    description:
      "Obtenez un prix clair et juste avant de confirmer votre livraison. Aucun frais caché.",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
        <path
          d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"
          fill="#E29D4F"
        />
      </svg>
    ),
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
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                    <path d="M3.18 23.76c.37.21.8.22 1.17.04l11.53-6.62L12.93 14l-9.75 9.76zm16.48-9.5L17.3 13l-4.37 4.18 4.37 4.18 2.38-1.37c.67-.38.67-1.35 0-1.73zM3 .28C2.69.46 2.5.79 2.5 1.17V22.83c0 .38.19.71.5.89l10.5-10.5L3 .28zm13.66 7.84L5.15.5C4.78.32 4.35.33 3.98.54L13.53 10.1l3.13-2.98z" />
                  </svg>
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
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#9E9E9E">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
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
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="#E29D4F">
                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z" />
                          </svg>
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
              <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" />
              </svg>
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
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M3.18 23.76c.37.21.8.22 1.17.04l11.53-6.62L12.93 14l-9.75 9.76zm16.48-9.5L17.3 13l-4.37 4.18 4.37 4.18 2.38-1.37c.67-.38.67-1.35 0-1.73zM3 .28C2.69.46 2.5.79 2.5 1.17V22.83c0 .38.19.71.5.89l10.5-10.5L3 .28zm13.66 7.84L5.15.5C4.78.32 4.35.33 3.98.54L13.53 10.1l3.13-2.98z" />
                </svg>
                <div className="flex flex-col leading-tight text-left">
                  <span className="text-xs opacity-80">Disponible sur</span>
                  <span className="font-semibold">Google Play</span>
                </div>
              </a>

              <div
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl font-medium border-2 cursor-not-allowed opacity-50"
                style={{ borderColor: "#E0E0E0", color: "#9E9E9E" }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#9E9E9E">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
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
