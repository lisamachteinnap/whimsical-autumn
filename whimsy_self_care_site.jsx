import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// WhimsicalAutumnAtelier — maximalistisch, verspielt & interaktiv 🍂✨

export default function WhimsicalAutumnAtelier() {
  const [openTip, setOpenTip] = useState(null);
  const [openCombo, setOpenCombo] = useState(null);

  const showerCombos = [
    {
      title: "Karamelllaub & Zimtnebel",
      products: [
        "Lush – Sticky Dates (Benzoeharz, Sandelholz)",
        "Sol de Janeiro Cheirosa '62 (Pistazie, Mandel, Vanille)",
        "Rituals – The Ritual of Ayurveda (Bodylotion)"
      ],
      blurb:
        "Ein warmer Duft wie ein Spaziergang durch goldene Blätter — süß, gemütlich und leicht verträumt."
    },
    {
      title: "Morgennebel & Apfelschimmer",
      products: [
        "Bilou – Slushy Apple (grüner Apfel)",
        "Bilou – Creamy Mandarin (Mandarine, Vanille)",
        "Jil Sander Sport Water (frisch-blumig)"
      ],
      blurb:
        "Der perfekte Herbstmorgen: frisch, wach und mit dem Gefühl, dass heute irgendetwas Magisches passiert."
    },
    {
      title: "Zartes Rosenlicht im Spätherbst",
      products: [
        "Victoria's Secret Romantic (Freesie, Pflaumenblüte)",
        "Victoria's Secret Coconut Milk & Rose Calm (cremig-blumig)",
        "Lush – Twilight (Lavendel, Tonka)"
      ],
      blurb:
        "Wie ein Herbstabend bei Kerzenlicht — floral, ruhig und ein bisschen melancholisch."
    }
  ];

  const whimsyIdeas = [
    {
      title: "Blattbotschaften 🍁",
      text: "Sammle schöne Herbstblätter, schreibe kleine Zitate oder Wünsche darauf und steck sie in dein Tagebuch oder an dein Fenster."
    },
    {
      title: "Kreative Stille",
      text: "Setz dich an den Balkon, hör ein Lied ohne Text und schreib alles auf, was dir in den Sinn kommt. Worte, Gerüche, Farben. Keine Regeln."
    },
    {
      title: "Pilzpostkarten",
      text: "Male oder bastle kleine Herbst-Postkarten mit Pilzen, Eicheln und Nebel – schick sie deinen Freunden oder steck sie heimlich in Bücher."
    },
    {
      title: "Laternenjournal",
      text: "Schreibe deine Gedanken im Dunkeln bei Kerzenlicht. Lass das Licht tanzen, während du über deinen Tag nachdenkst."
    },
    {
      title: "Tee & Farben",
      text: "Wähle jeden Nachmittag eine Tee-Sorte und ein farblich passendes Outfit oder Accessoire. Lass beides deinen Tag bestimmen."
    }
  ];

  const floatingLeaves = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-amber-50 via-rose-100 to-orange-200 text-stone-800 font-serif">
      {/* Schwebende Blätter */}
      {floatingLeaves.map((i) => (
        <motion.div
          key={i}
          className="absolute text-2xl select-none"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: [0, 800], x: [0, (i % 2 === 0 ? 40 : -40)], opacity: [0.8, 0.3, 0.8] }}
          transition={{ repeat: Infinity, duration: 10 + Math.random() * 10, delay: i * 0.7 }}
          style={{ left: `${Math.random() * 100}%` }}
        >
          🍂
        </motion.div>
      ))}

      <header className="relative z-10 max-w-4xl mx-auto p-6 flex items-center gap-4">
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
          className="w-16 h-16 bg-gradient-to-tr from-orange-300 to-pink-300 rounded-2xl shadow-xl flex items-center justify-center"
        >
          <span className="text-3xl">🕯️</span>
        </motion.div>
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl font-extrabold leading-tight drop-shadow-sm"
          >
            Whimsical Autumn Atelier
          </motion.h1>
          <p className="text-sm opacity-80 italic">Magische Ideen, Düfte & kreative Zuflucht für kühle Tage ✨</p>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto p-6 grid gap-10">
        {/* Whimsical Herbstideen */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-orange-200"
        >
          <h2 className="text-3xl font-bold mb-3">Herbstliche Whimsy-Ideen 🍁</h2>
          <p className="text-gray-700 mb-4 text-sm">Kleine Dinge, die dein Leben verzaubern — sanft, schön und unlogisch perfekt.</p>
          <div className="space-y-3">
            {whimsyIdeas.map((idea, i) => (
              <div key={i} className="border border-orange-100 rounded-2xl overflow-hidden shadow-inner">
                <button
                  onClick={() => setOpenTip(openTip === i ? null : i)}
                  className="w-full flex justify-between items-center p-4 bg-gradient-to-r from-amber-100 to-pink-100 hover:from-amber-200 transition-all"
                >
                  <span className="font-semibold text-lg">{idea.title}</span>
                  <span>{openTip === i ? "–" : "+"}</span>
                </button>
                <AnimatePresence>
                  {openTip === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-white/80 text-sm text-gray-700"
                    >
                      {idea.text}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Duschkombinationen */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-orange-200"
        >
          <h2 className="text-3xl font-bold mb-3">Duftkombinationen & kleine Rituale 🧴</h2>
          <p className="text-sm mb-4 opacity-80">Aromatische Mini-Welten – inspiriert vom goldenen Herbstlicht.</p>
          <div className="space-y-3">
            {showerCombos.map((combo, i) => (
              <div key={i} className="border border-orange-100 rounded-2xl overflow-hidden shadow-inner">
                <button
                  onClick={() => setOpenCombo(openCombo === i ? null : i)}
                  className="w-full flex justify-between items-center p-4 bg-gradient-to-r from-orange-100 to-rose-100 hover:from-orange-200 transition-all"
                >
                  <span className="font-semibold text-lg">{combo.title}</span>
                  <span>{openCombo === i ? "–" : "+"}</span>
                </button>
                <AnimatePresence>
                  {openCombo === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-white/80 text-sm"
                    >
                      <p className="mb-2">{combo.blurb}</p>
                      <ul className="list-disc list-inside opacity-80">
                        {combo.products.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Kreative Herbstmomente */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-orange-200"
        >
          <h2 className="text-3xl font-bold mb-3">Kreative Herbstmomente 🎨</h2>
          <ul className="list-disc list-inside text-sm space-y-2">
            <li>Bastle eine Mini-Galerie aus gepressten Blättern und häng sie mit Washi-Tape auf.</li>
            <li>Schreibe einen Brief an dein zukünftiges Ich und versiegel ihn mit einem Blattstempel.</li>
            <li>Erstelle eine Playlist namens „Kupferne Nachmittage“ und hör sie beim Journaling.</li>
            <li>Mach ein herbstliches Flatlay-Foto (Buch, Kerze, Schal, Apfeltee) und poste es mit Glitzer-Emoji. ✨</li>
          </ul>
        </motion.section>

        {/* Footer */}
        <footer className="p-6 text-center text-sm opacity-70 italic">
          <p>© 2025 Whimsical Autumn Atelier 🍁 – maximalistisch, magisch & ein bisschen unlogisch</p>
        </footer>
      </main>
    </div>
  );
}
