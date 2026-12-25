import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const faqs = [
  {
    question: "Je suis débutant complet, c'est fait pour moi ?",
    answer:
      "Oui. 60% des personnes que j'accompagne n'avaient jamais mis les pieds dans une salle. On part de zéro, sans jugement.",
  },
  {
    question: 'Combien de temps par semaine ?',
    answer:
      "Selon le programme, entre 2 et 3 séances par semaine de 45 min à 1h. On adapte toujours à ta disponibilité réelle, pas à un idéal impossible.",
  },
  {
    question: 'Où se déroulent les séances ?',
    answer:
      "Au studio Sport Forge (12 rue des Arts, Lille) ou en visio selon le programme choisi. Le bilan initial peut se faire à distance.",
  },
  {
    question: 'Quels sont les tarifs ?',
    answer:
      "Les programmes démarrent à 240€/mois. Le bilan initial est toujours offert, sans engagement. Contacte-moi pour un devis personnalisé.",
  },
  {
    question: 'Et si je dois annuler une séance ?',
    answer:
      "Préviens 24h à l'avance et on reprogramme sans frais. La vie, ça arrive — ça ne doit pas être un frein à la régularité.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      id="faq"
      className="py-20 lg:py-32"
      style={{ backgroundColor: 'var(--color-black)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — titre */}
          <div>
            <p className="section-label">FAQ</p>
            <h2
              className="heading-xl mb-6"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', color: 'var(--color-white)' }}
            >
              Tes<br />questions
            </h2>
            <p className="text-sm" style={{ color: 'var(--color-gray)' }}>
              Une autre question ? Écris-moi, je réponds personnellement.
            </p>
          </div>

          {/* Right — accordéon */}
          <div>
            {faqs.map((faq, i) => (
              <div key={i} className="accordion-item">
                <button
                  className="accordion-trigger"
                  onClick={() => toggle(i)}
                  aria-expanded={openIndex === i}
                >
                  <span>{faq.question}</span>
                  <span
                    className="shrink-0 ml-4 transition-transform duration-200"
                    style={{ color: 'var(--color-lime)' }}
                  >
                    {openIndex === i ? <X size={20} /> : <Plus size={20} />}
                  </span>
                </button>

                <div
                  className="accordion-content"
                  style={{
                    maxHeight: openIndex === i ? '300px' : '0',
                    paddingBottom: openIndex === i ? '1.25rem' : '0',
                  }}
                >
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-gray)' }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
