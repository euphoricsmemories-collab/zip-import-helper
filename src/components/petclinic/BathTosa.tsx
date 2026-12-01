import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/petclinic/Reveal";
import { whatsappUrl } from "@/lib/petclinic";

const bathTosaPhoto = "/images/services/banho-e-tosa-final.png";
const goldenPhoto = "/images/services/banho-e-tosa-card.jpg";

const SCHEDULE_URL = whatsappUrl("Olá! Gostaria de agendar um banho e tosa para o meu pet na PetClin.");
const INFO_URL = whatsappUrl("Olá, vim pelo site e gostaria de saber mais sobre Banho e Tosa.");

const HIGHLIGHTS = [
  "Banho com produtos para cada pelagem",
  "Tosa higiênica e estética",
  "Hidratação e escovação",
  "Unhas e limpeza de ouvidos",
];

export function BathTosa() {
  return (
    <section id="banho-e-tosa" className="bath-section relative isolate scroll-mt-24 overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Reveal>
              <h2 className="bath-title font-display">
                Banho e tosa com <span className="bath-accent">carinho</span>, em Penedo.
              </h2>
              <p className="bath-copy mt-4 max-w-lg">
                Seu pet limpinho, cheiroso e <span className="bath-accent">bem cuidado</span>, com quem conhece ele pelo nome.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <ul className="bath-list mt-7 max-w-lg">
                {HIGHLIGHTS.map((item, index) => (
                  <li key={item} className="bath-item" style={{ ["--i" as string]: index }}>
                    <span className="bath-number font-serif">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Button asChild variant="heroWhatsapp" className="mt-8 h-12 w-full rounded-[8px] px-6 text-base font-semibold sm:w-auto">
              <a href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.5 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5ZM12 22a10 10 0 0 1-5.1-1.4l-.4-.2-3.7 1 1-3.6-.3-.4A10 10 0 1 1 12 22Zm5.5-7.5c-.3-.2-1.8-.9-2-.9-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.3.2-.6.1a8.2 8.2 0 0 1-4-3.5c-.3-.4.3-.4.9-1.5.1-.2 0-.4 0-.6l-.9-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.2.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2.1 3.3 5.1 4.6 1.9.8 2.6.9 3.5.8.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4Z" />
                </svg>
                Agendar banho e tosa pelo WhatsApp
              </a>
            </Button>
          </div>

          <Reveal delay={160} className="relative mx-auto w-full max-w-[30rem] pr-3 pb-3">
            <div aria-hidden="true" className="bath-photo-block pointer-events-none absolute inset-0 top-3 left-3 rounded-[16px]" />
            <img
              src={bathTosaPhoto}
              alt="Arte promocional da PetClin: cão de pelagem marrom com toalha de patinhas segurando uma escova de banho na boca, com o texto Hoje é dia de Banho & Tosa"
              width={1122}
              height={1402}
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-[16px] object-cover"
            />
          </Reveal>
        </div>

        <div className="bath-banner mt-14 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] items-center gap-4 p-3 sm:mt-20 sm:gap-8 sm:p-4">
          <img
            src={goldenPhoto}
            alt="Golden retriever de olhos fechados tomando banho de chuveiro"
            width={736}
            height={981}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-[12px] object-cover object-[50%_35%]"
          />
          <div className="min-w-0 text-center">
            <p className="bath-lettering font-display">Banho &amp; Tosa</p>
            <a href={INFO_URL} target="_blank" rel="noopener noreferrer" className="bath-more mt-3 inline-flex items-center gap-1.5 font-semibold">
              Saiba mais <span aria-hidden="true" className="bath-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
