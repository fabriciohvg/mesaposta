import Image from "next/image";
import {
  AtSign,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  Gift,
  HelpCircle,
  Quote,
  Shuffle,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  CouponOffer,
  CtaButton,
  Divider,
  Eyebrow,
  SectionHeading,
  StripeBar,
} from "@/components/marketing/shared";
import { SiteHeader } from "@/components/marketing/site-header";
import { AUTHOR_HANDLE, AUTHOR_NAME, PRICE_LABEL } from "@/lib/site";

const painPoints = [
  {
    icon: Users,
    text: "Fica sem graça na hora de receber visitas e não sabe por onde começar a montar a mesa.",
  },
  {
    icon: Shuffle,
    text: "Compra jogo americano, sousplat, guardanapo bonito... e não sabe combinar tudo depois.",
  },
  {
    icon: Eye,
    text: "Vê mesas lindas no Pinterest e no Instagram, mas não sabe como reproduzir isso no seu dia a dia.",
  },
  {
    icon: HelpCircle,
    text: "Fica na dúvida sobre as regras de etiqueta... e se há situações em que pode deixar alguma de lado.",
  },
];

const curriculum = [
  {
    title: "O que é uma mesa posta",
    description: "O real significado por trás do gesto — e a diferença entre mesa formal e informal.",
  },
  {
    title: "Por onde começar",
    description: "Como montar uma base neutra (e por que ela não deixa sua mesa “sem graça”).",
  },
  {
    title: "Roupas de mesa",
    description: "Toalha, jogo americano e trilho de mesa: quando usar cada um e como combinar.",
  },
  {
    title: "Conhecendo as peças",
    description: "Pratos, xícaras, canecas, talheres, taças e guardanapos, sem mistério.",
  },
  {
    title: "Itens essenciais e acessórios",
    description: "Sousplat e porta-guardanapos: os detalhes que elevam qualquer mesa.",
  },
  {
    title: "Montando a mesa",
    description: "Passo a passo completo para café da manhã, almoço e jantar.",
  },
  {
    title: "Combinações",
    description: "Como combinar estampas, louças e cores sem medo de errar.",
  },
  {
    title: "Travessas e serviço americano",
    description: "Como servir à mesa com praticidade e elegância.",
  },
  {
    title: "Bônus: sua listinha",
    description: "Um checklist completo de tudo o que você precisa ter em casa.",
  },
  {
    title: "Da minha mesa para a sua",
    description: "Uma carta final da Evelyn, de coração para coração.",
  },
];

const includedItems = [
  "E-book digital em PDF, com acesso vitalício",
  "Mais de 90 páginas com passo a passo ilustrado",
  "Bônus: checklist completo para nunca mais esquecer nada",
  "Acesso imediato após a confirmação do pagamento",
  "Leia no celular, tablet ou computador",
];

const bonusTags = [
  "Roupas de mesa",
  "Louças",
  "Taças e copos",
  "Talheres",
  "Porta-guardanapos",
  "Travessas e bowls",
  "Açucareiro e leiteira",
  "Cesta de pães",
  "Boleiras e bandejas",
];

const faqs = [
  {
    question: "Como eu recebo o e-book?",
    answer:
      "Assim que o pagamento é confirmado, você recebe o link de acesso por e-mail e já pode baixar o PDF na hora.",
  },
  {
    question: "Funciona no celular?",
    answer:
      "Sim! O guia é em PDF e pode ser lido no celular, no tablet ou no computador, do jeito que for mais confortável para você.",
  },
  {
    question: "Preciso ter uma louça cheia de coisas caras?",
    answer:
      "Não. O guia te ensina a montar mesas lindas com o que você já tem em casa, e mostra o que vale a pena investir aos poucos.",
  },
  {
    question: "E se eu não gostar do conteúdo?",
    answer: "Você tem 7 dias de garantia incondicional. Se não for para você, é só pedir reembolso.",
  },
  {
    question: "Por quanto tempo eu tenho acesso ao guia?",
    answer: "Para sempre. Depois da compra, o guia é seu, sem prazo de expiração.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-brand-cream">
      <StripeBar />

      <SiteHeader />

      {/* Hero */}
      <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-brand-cream to-brand-cream-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-8 sm:gap-14 sm:px-6 sm:py-14 md:grid-cols-2 md:items-center md:gap-16 md:py-12 lg:py-16 xl:py-20">
          <div>
            <Eyebrow>Seu e-book sobre mesa posta</Eyebrow>
            <h1 className="mt-3 font-heading text-4xl text-brand-sage sm:mt-4 sm:text-6xl">
              Mesa Posta
              <span className="block italic text-brand-sage/90">Descomplicada</span>
            </h1>
            <p className="mt-4 text-base text-brand-ink-soft sm:mt-6 sm:text-lg">
              Aprenda o essencial, sem complicação. Porque o dia a dia também merece uma mesa posta.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink sm:mt-4 sm:text-base">
              <span className="sm:hidden">
                Um guia ilustrado para criar mesas bonitas com o que você já tem em casa.
              </span>
              <span className="hidden sm:inline">
                Um guia prático e ilustrado para você montar mesas bonitas com o que já tem em casa: do
                café da manhã em família ao jantar especial, sem enrolação e sem regras engessadas.
              </span>
            </p>

            <div className="mt-5 flex flex-col items-center gap-2.5 sm:mt-7 sm:items-start">
              <CouponOffer className="w-full" />
              <CtaButton className="w-full">Quero meu guia por {PRICE_LABEL}</CtaButton>
              <span className="w-full text-center text-xs text-brand-ink-soft sm:text-sm">
                Pagamento único &middot; acesso imediato
              </span>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-2 text-xs text-brand-ink-soft sm:mt-9 sm:text-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-brand-sage-light" />
                Garantia de 7 dias
              </span>
              <span className="flex items-center gap-2">
                <Clock className="size-4 text-brand-sage-light" />
                Acesso imediato
              </span>
              <span className="flex items-center gap-2">
                <BookOpen className="size-4 text-brand-sage-light" />
                +90 páginas
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-md">
{/*             <div className="absolute -bottom-6 -left-10 hidden aspect-square w-36 overflow-hidden rounded-full border-4 border-brand-paper shadow-lg sm:block sm:w-44 md:-left-16 md:w-52">
              <Image
                src="/ebook/foto-capa-ebook.png"
                alt="Detalhe de uma mesa posta ensinada no guia"
                fill
                sizes="(min-width: 768px) 208px, 176px"
                className="object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-2 z-10 flex size-20 -rotate-6 flex-col items-center justify-center rounded-full bg-brand-rose text-center text-white shadow-lg sm:size-24">
              <span className="text-[0.6rem] uppercase tracking-wide">por apenas</span>
              <span className="font-heading text-lg leading-none sm:text-xl">R$ 47</span>
            </div> */}
            <div className="relative aspect-[4/5]">
              <Image
                src="/ebook/mock-up-ebook-cover.png"
                alt="Capa do Guia Prático de Mesa Posta Descomplicada"
                fill
                priority
                sizes="(min-width: 768px) 448px, 384px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pain points */}
      <section className="border-y border-brand-gold/10 bg-brand-paper px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Você se identifica?"
            title="Sua mesa merece mais do que “é só colocar os pratos”"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {painPoints.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-start gap-4 rounded-xl border border-brand-sage-pale bg-brand-cream p-6"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-rose-pale text-brand-rose">
                  <Icon className="size-5" />
                </span>
                <p className="text-brand-ink">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center italic text-brand-ink-soft">
            Se você respondeu &ldquo;sim&rdquo; para pelo menos uma dessas, o Guia Mesa Posta Descomplicada
            foi feito para você.
          </p>
        </div>
      </section>

      {/* Promise */}
      <section className="bg-brand-sage px-6 py-20 text-brand-cream">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border-4 border-brand-cream/15 shadow-xl">
            <Image
              src="/ebook/foto-capa-ebook.png"
              alt="Mesa posta com pratos, talheres e guardanapo, ensinada no guia"
              fill
              sizes="(min-width: 768px) 320px, 288px"
              className="object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <Quote className="mx-auto size-8 text-brand-cream/40 md:mx-0" />
            <blockquote className="mt-4 text-balance font-heading text-2xl italic leading-snug sm:text-3xl">
              &ldquo;A mesa posta é uma demonstração de afeto e cuidado com quem recebemos em nosso
              lar.&rdquo;
            </blockquote>
            <Divider light className="my-8 md:justify-start" />
            <p className="text-pretty text-brand-cream/85">
              Mais do que dispor pratos e talheres, montar a mesa é um gesto de cuidado. Neste guia, a
              Evelyn te ensina o passo a passo para transformar refeições simples em momentos de conexão,
              sem precisar seguir regras engessadas, sabendo exatamente quando (e como) usá-las.
            </p>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="conteudo" className="bg-brand-cream-soft px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="O que você vai encontrar"
            title="Tudo o que você precisa para descomplicar sua mesa"
            description="Um guia completo, dividido em módulos práticos — do básico ao avançado."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {curriculum.map((item, index) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-xl border border-brand-gold/15 bg-brand-paper p-6"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-brand-gold/40 font-heading text-sm text-brand-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-lg text-brand-sage">{item.title}</h3>
                  <p className="mt-1 text-sm text-brand-ink-soft">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview */}
      <section className="border-y border-brand-gold/10 bg-brand-paper px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Um gostinho de dentro" title="O tom do guia, direto das páginas" />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-brand-gold/20 bg-brand-cream shadow-sm">
              <StripeBar />
              <div className="p-8">
                <h3 className="font-heading text-2xl italic text-brand-sage">Formal ou informal?</h3>
                <div className="mt-3 h-px w-12 bg-brand-gold/50" />
                <p className="mt-4 text-sm leading-relaxed text-brand-ink-soft">
                  &ldquo;A mesa posta formal é voltada para situações mais formais... Já a mesa posta
                  informal é voltada para o dia a dia, e dá mais abertura para abrirmos exceções às regras
                  de etiqueta.&rdquo;
                </p>
                <div className="mt-5 rounded-lg border-l-4 border-brand-sage-light bg-brand-sage-pale/40 p-4 text-sm italic text-brand-ink">
                  Pense nas regras de etiqueta como uma caixa de ferramentas: nem sempre você vai precisar
                  usá-las, mas, quando precisar, basta abrir a caixa e escolher a ferramenta certa.
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-brand-gold/20 bg-brand-cream shadow-sm">
              <StripeBar />
              <div className="p-8">
                <h3 className="font-heading text-2xl italic text-brand-sage">Que bom ter você aqui!</h3>
                <div className="mt-3 h-px w-12 bg-brand-gold/50" />
                <p className="mt-4 text-sm leading-relaxed text-brand-ink-soft">
                  &ldquo;A mesa posta transforma a refeição: o que seria um simples ato de comer torna-se
                  um momento de conexão entre as pessoas, fortalecendo laços e formando memórias
                  afetivas.&rdquo;
                </p>
                <p className="mt-5 font-script text-xl text-brand-sage">
                  Prepare um cafezinho e venha comigo descomplicar esse mundo maravilhoso da mesa posta.
                </p>
                <span className="mt-2 block text-sm text-brand-ink-soft">— {AUTHOR_NAME}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonus */}
      <section className="bg-brand-sage-pale/40 px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border-2 border-dashed border-brand-gold/40 bg-brand-paper p-10 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-gold-pale text-brand-gold">
            <Gift className="size-6" />
          </span>
          <Eyebrow className="mt-4 block">Bônus exclusivo</Eyebrow>
          <h2 className="mt-2 font-heading text-3xl text-brand-sage">Sua listinha, feita com carinho</h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-ink-soft">
            Um checklist completo para você nunca mais esquecer nada: roupas de mesa, louças, taças,
            talheres, guardanapos e tudo o que usamos para servir, da mantegueira à boleira.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {bonusTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-brand-gold/30 bg-brand-gold-pale/50 px-3 py-1 text-xs text-brand-sage"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Author */}
      <section className="bg-brand-cream px-6 py-20">
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[0.75fr_1.25fr] md:items-center">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-64 overflow-hidden rounded-2xl border-4 border-brand-paper shadow-lg ring-1 ring-brand-gold/20">
            <Image
              src="/ebook/foto-evelyn-guimaraes.png"
              alt={`${AUTHOR_NAME}, autora do guia`}
              fill
              sizes="(min-width: 768px) 256px, 224px"
              className="object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="font-heading text-2xl text-brand-sage">Sobre a Evelyn</h2>
            <p className="mt-4 text-brand-ink-soft">
              {AUTHOR_NAME} é o rosto por trás do @{AUTHOR_HANDLE}, perfil dedicado a mostrar que mesas
              bonitas cabem no dia a dia, sem luxo, sem complicação, só com carinho. Neste guia, ela reuniu
              tudo o que aprendeu ao longo dos anos para te ajudar a montar mesas incríveis com o que você
              já tem em casa.
            </p>
            <blockquote className="mt-6 font-script text-2xl text-brand-sage">
              Prepare um cafezinho e venha comigo descomplicar esse mundo maravilhoso da mesa posta.
            </blockquote>
            <div className="mt-4 flex items-center justify-center gap-1.5 text-sm text-brand-ink-soft md:justify-start">
              <AtSign className="size-4" />
              {AUTHOR_HANDLE}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="comprar" className="relative overflow-hidden bg-brand-sage px-6 py-20 text-brand-cream">
        <div className="mx-auto max-w-xl text-center">
          <Eyebrow className="text-brand-gold-pale">Garanta o seu</Eyebrow>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl">
            Guia Prático de Mesa Posta Descomplicada
          </h2>

          <div className="mt-8 rounded-2xl bg-brand-cream p-8 text-left text-brand-ink shadow-2xl sm:p-10">
            <ul className="space-y-3">
              {includedItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-sage" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="my-6 h-px bg-brand-sage-pale" />

            <div className="text-center">
              <span className="text-sm text-brand-ink-soft">Pagamento único</span>
              <div className="font-heading text-5xl text-brand-sage">{PRICE_LABEL}</div>
              <span className="text-sm text-brand-ink-soft">à vista, sem mensalidade</span>
            </div>

            <CouponOffer className="mt-6 w-full" />
            <CtaButton className="mt-3 w-full">Quero meu guia agora</CtaButton>
            <p className="mt-3 text-center text-xs text-brand-ink-soft">
              Pagamento processado com segurança
            </p>
          </div>

          <div className="mt-8 flex sm:items-start gap-1 text-sm text-brand-cream/85">
            <ShieldCheck className="hidden sm:block size-5" />
            Garantia incondicional de 7 dias. Se não for para você, devolvemos 100% do seu dinheiro.
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-cream-soft px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Dúvidas frequentes" title="Perguntas frequentes" />
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-brand-gold/15 bg-brand-paper px-6 py-4 open:pb-5"
              >
                <summary className="cursor-pointer list-none font-heading text-lg text-brand-sage marker:content-none">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm text-brand-ink-soft">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-rose px-6 py-16 text-center text-white">
        <h2 className="font-heading text-3xl">Sua mesa merece esse carinho</h2>
        <p className="mt-3 text-white/90">
          Comece hoje mesmo a descomplicar suas refeições, por apenas {PRICE_LABEL}.
        </p>
        <div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3">
          <CouponOffer tone="dark" className="w-full" />
          <CtaButton variant="inverted" className="w-full sm:w-auto">
            Quero meu guia agora
          </CtaButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-ink px-6 py-10 text-brand-cream/70">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-heading text-base text-brand-cream">Mesa Posta Descomplicada</p>
            <p>{AUTHOR_NAME}</p>
          </div>
          <a
            href={`https://instagram.com/${AUTHOR_HANDLE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-brand-cream"
          >
            <AtSign className="size-4" />
            {AUTHOR_HANDLE}
          </a>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-brand-cream/50">
          Este é um material educativo e de inspiração. Os resultados podem variar de acordo com a prática
          de cada pessoa. © {new Date().getFullYear()} Mesa Posta Descomplicada. Todos os direitos
          reservados.
        </p>
      </footer>
    </div>
  );
}
