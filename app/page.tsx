import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { SectionHeading } from "@/components/SectionHeading";
import {
  areas,
  audiences,
  challenges,
  contact,
  founders,
  highlights,
  methodPillars,
  partnerships,
  principles,
  projects,
  researchStats,
  timeline,
  values,
  workshop
} from "@/data/content";

function MiniList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] ${
            light
              ? "border-white/16 bg-white/8 text-white/78"
              : "border-navy/12 bg-white/72 text-navy/72"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="inicio" className="relative overflow-hidden bg-porcelain pt-32 surface-grid">
          <span className="circle-mark -right-24 top-20 h-72 w-72" />
          <span className="circle-mark left-1/2 top-36 h-[34rem] w-[34rem] -translate-x-1/2 opacity-60" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
            <div className="fade-up relative z-10">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-navy-2">
                Ciência · Formação · Impacto Social
              </p>
              <h1 className="mt-6 max-w-4xl font-serif text-6xl font-semibold leading-[0.92] text-navy text-balance md:text-7xl lg:text-8xl">
                A ciência acontece por pessoas.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-graphite/76 md:text-xl">
                O Instituto Pessoa aproxima profissionais, instituições, pacientes e sociedade do
                universo da pesquisa clínica por meio da educação, da produção de conhecimento, da
                literacia científica e do desenvolvimento institucional.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#atuacao">Conheça nossa atuação</ButtonLink>
                <ButtonLink href={contact.whatsappUrl} variant="secondary">
                  Fale com o Instituto
                </ButtonLink>
              </div>
              <MiniList items={highlights} />
            </div>
            <div className="relative min-h-[520px] overflow-hidden rounded-[8px] bg-white shadow-soft lg:min-h-[690px]">
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-mist to-transparent" />
              <Image
                src="/images/fundadoras-recorte.png"
                alt="Fundadoras do Instituto Pessoa, Leise Maira Carmelin e Renata de Lima Pessoa"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-contain object-bottom px-6 pt-12"
                priority
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-[8px] border border-white/28 bg-navy/88 p-5 text-white backdrop-blur">
                <p className="font-serif text-2xl font-semibold">Instituto Pessoa</p>
                <p className="mt-1 text-sm text-white/74">A ciência acontece por pessoas.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="instituto" className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <SectionHeading
              eyebrow="Instituto Pessoa"
              title="Ciência que se traduz. Conhecimento que transforma."
            />
            <div className="space-y-6 text-lg leading-8 text-graphite/78">
              <p>
                O Instituto Pessoa é uma instituição de educação, pesquisa, consultoria, conteúdo e
                impacto social voltada ao fortalecimento da pesquisa clínica e da saúde.
              </p>
              <p>
                Nasceu da experiência de profissionais que vivenciam os desafios da assistência, do
                ensino, da gestão e da pesquisa clínica e acreditam que conhecimento técnico, ética
                e humanização devem caminhar juntos.
              </p>
              <p>
                O Instituto estrutura sua atuação de forma progressiva, conectando profissionais,
                instituições, pacientes e sociedade.
              </p>
              <blockquote className="border-l-2 border-gold pl-6 font-serif text-3xl leading-tight text-navy">
                Não somos apenas uma escola de cursos. Somos uma instituição em construção, criada
                para reduzir a distância entre a ciência e as pessoas.
              </blockquote>
            </div>
          </div>
        </section>

        <section className="bg-navy py-24 text-white">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              title="Ainda existe uma distância entre a ciência e as pessoas."
              text="O Instituto Pessoa nasce para construir pontes entre esses mundos."
              light
            />
            <div className="mt-14 grid gap-px overflow-hidden rounded-[8px] border border-white/12 bg-white/12 md:grid-cols-2 lg:grid-cols-4">
              {challenges.map((item) => (
                <article key={item.title} className="bg-navy-2/70 p-7">
                  <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-sky">
                    {item.title}
                  </h3>
                  <p className="mt-5 leading-7 text-white/76">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-porcelain py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-5 lg:grid-cols-3">
              {principles.map((item) => (
                <article key={item.title} className="border-t border-navy/16 pt-7">
                  <h3 className="font-serif text-4xl font-semibold text-navy">{item.title}</h3>
                  <p className="mt-5 leading-7 text-graphite/76">{item.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <SectionHeading title="O que orienta nossas escolhas" />
              <div className="grid gap-6 sm:grid-cols-2">
                {values.map((item) => (
                  <div key={item.title} className="border-t border-navy/14 pt-5">
                    <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 leading-7 text-graphite/72">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="atuacao" className="relative overflow-hidden bg-white py-24">
          <span className="circle-mark -left-40 top-16 h-96 w-96" />
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="Nosso ecossistema"
              title="Cinco áreas. Um único propósito."
              text="Educação, consultoria, pesquisa, impacto social e conteúdo atuam como frentes conectadas de uma mesma construção institucional."
              align="center"
            />
            <div className="mt-16 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative mx-auto aspect-square w-full max-w-[520px] rounded-full border border-navy/14 bg-porcelain p-8 shadow-soft">
                <div className="absolute inset-8 rounded-full border border-sky/26" />
                <div className="absolute inset-20 rounded-full border border-gold/28" />
                <div className="absolute inset-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-center text-white shadow-glow">
                  <span className="font-serif text-3xl font-semibold leading-none">
                    Instituto
                    <br />
                    Pessoa
                  </span>
                </div>
                {areas.map((area, index) => {
                  const positions = [
                    "left-1/2 top-3 -translate-x-1/2",
                    "right-4 top-1/4",
                    "right-12 bottom-10",
                    "left-12 bottom-10",
                    "left-4 top-1/4"
                  ];
                  return (
                    <div
                      key={area.title}
                      className={`absolute max-w-32 rounded-full border border-navy/12 bg-white px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.12em] text-navy shadow-sm ${positions[index]}`}
                    >
                      {area.title}
                    </div>
                  );
                })}
              </div>
              <div className="grid gap-5">
                {areas.map((area) => (
                  <article key={area.title} className="grid gap-3 border-t border-navy/12 pt-5 sm:grid-cols-[12rem_1fr]">
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-navy-2">
                      {area.title}
                    </h3>
                    <p className="leading-7 text-graphite/76">{area.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projetos" className="bg-porcelain py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="O que estamos construindo"
              title="Projetos que transformam conhecimento em ação."
            />
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <article key={project.title} className="rounded-[8px] border border-navy/10 bg-white p-7 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy-2">
                    {project.eyebrow}
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight text-navy">
                    {project.title}
                  </h3>
                  <p className="mt-4 leading-7 text-graphite/74">{project.text}</p>
                  <MiniList items={project.highlights} />
                  {project.cta ? (
                    <Link
                      href="#contato"
                      className="mt-7 inline-flex text-sm font-bold text-navy underline decoration-gold underline-offset-8"
                    >
                      {project.cta}
                    </Link>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="metodo" className="overflow-hidden bg-navy py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <SectionHeading
                eyebrow="Método Pessoa®"
                title="Um método. Seis pilares. Um propósito."
                text="O Método Pessoa® organiza uma visão de pesquisa clínica que combina estratégia, processo, ética, sensibilização e acolhimento."
                light
              />
              <div className="relative mt-10 overflow-hidden rounded-[8px] border border-white/12 bg-white/8">
                <Image
                  src="/images/metodo-pessoa-referencia.png"
                  alt="Referência visual do Método Pessoa"
                  width={1024}
                  height={1536}
                  className="h-[440px] w-full object-cover object-top opacity-90"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {methodPillars.map((pillar) => (
                <article key={`${pillar.letter}-${pillar.title}`} className="border border-white/12 bg-white/7 p-5">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-sky/40 font-serif text-3xl text-sky">
                      {pillar.letter}
                    </span>
                    <h3 className="text-lg font-bold">{pillar.title}</h3>
                  </div>
                  <p className="mt-4 leading-7 text-white/74">{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <SectionHeading
                  eyebrow="Nossa história começou na prática"
                  title={workshop.title}
                  text={workshop.text}
                />
                <MiniList items={workshop.topics} />
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {workshop.numbers.map((number) => (
                    <div key={number} className="border-t border-navy/12 pt-4 font-serif text-2xl font-semibold text-navy">
                      {number}
                    </div>
                  ))}
                </div>
                <p className="mt-8 border-l-2 border-gold pl-5 font-serif text-3xl text-navy">
                  Compartilhar é multiplicar.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {workshop.images.map((image, index) => (
                  <div
                    key={image.src}
                    className={`relative overflow-hidden rounded-[8px] bg-mist ${
                      index === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="fundadoras" className="bg-porcelain py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="Liderança"
              title="Experiência que sustenta o Instituto."
              align="center"
            />
            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {founders.map((founder) => (
                <article key={founder.name} className="overflow-hidden rounded-[8px] bg-white shadow-soft">
                  <div className="relative h-[520px] bg-mist">
                    <Image
                      src={founder.image}
                      alt={`Foto de ${founder.name}`}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy-2">
                      {founder.role}
                    </p>
                    <h3 className="mt-3 font-serif text-4xl font-semibold text-navy">
                      {founder.name}
                    </h3>
                    <p className="mt-4 leading-7 text-graphite/76">{founder.text}</p>
                    <MiniList items={founder.highlights} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <SectionHeading
              eyebrow="Escuta antes da construção"
              title="Antes de criar uma formação, ouvimos quem vive a realidade."
              text="Em maio de 2025, Renata Pessoa realizou uma pesquisa com 131 coordenadores de pesquisa clínica para compreender experiências, dificuldades, lacunas de formação e perspectivas de carreira."
            />
            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                {researchStats.map((stat) => (
                  <div key={stat} className="rounded-[8px] border border-navy/10 bg-porcelain p-6 font-serif text-3xl font-semibold leading-tight text-navy">
                    {stat}
                  </div>
                ))}
              </div>
              <p className="mt-8 text-lg leading-8 text-graphite/76">
                Os resultados ajudaram a fundamentar a criação do COORDENA e reforçaram uma
                convicção institucional: soluções relevantes começam pela escuta.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-porcelain py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading title="Para quem existimos" align="center" />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {audiences.map((group) => (
                <article key={group.title} className="border-t border-navy/16 pt-6">
                  <h3 className="font-serif text-4xl font-semibold text-navy">{group.title}</h3>
                  <ul className="mt-6 grid gap-2 text-graphite/76">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="parcerias" className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <SectionHeading
                eyebrow="Construção conjunta"
                title="Transformações relevantes não são construídas de forma isolada."
                text="O Instituto Pessoa está aberto ao desenvolvimento de iniciativas com organizações que compartilhem o compromisso com educação, ciência, ética, participação social e inovação responsável."
              />
              <div className="mt-8">
                <ButtonLink href="#contato">Proponha uma parceria</ButtonLink>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {partnerships.map((item) => (
                <div key={item} className="border-b border-navy/12 py-4 text-lg font-semibold text-navy">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy py-24 text-white">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="O Instituto que estamos construindo"
              title="Crescer sem perder a essência."
              text="Ambição com método. Crescimento com propósito."
              light
              align="center"
            />
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {timeline.map((period) => (
                <article key={period.year} className="border border-white/12 bg-white/7 p-7">
                  <h3 className="font-serif text-5xl font-semibold text-sky">{period.year}</h3>
                  <ul className="mt-6 grid gap-3 text-white/76">
                    {period.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy-2 py-24 text-white">
          <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
            <h2 className="font-serif text-5xl font-semibold leading-none text-balance md:text-7xl">
              A ciência não acontece sozinha.
            </h2>
            <p className="mx-auto mt-8 max-w-3xl whitespace-pre-line text-xl leading-9 text-white/78">
              {`Ela acontece quando profissionais estão preparados.
Quando pacientes compreendem.
Quando instituições colaboram.
Quando o conhecimento se transforma em cuidado, decisão e possibilidade.`}
            </p>
            <p className="mt-8 font-serif text-4xl font-semibold text-sky">
              A ciência acontece por pessoas.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={contact.whatsappUrl} variant="light">
                Fale com o Instituto
              </ButtonLink>
              <ButtonLink href="#projetos" variant="light">
                Conheça nossos projetos
              </ButtonLink>
            </div>
          </div>
        </section>

        <section id="contato" className="bg-porcelain py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <SectionHeading
                eyebrow="Contato"
                title="Instituto Pessoa"
                text="Converse com o Instituto sobre formação, consultoria, pesquisa, literacia, advocacy ou parcerias institucionais."
              />
              <div className="mt-8 grid gap-4 text-lg text-graphite/78">
                <Link href={`mailto:${contact.email}`} className="font-semibold text-navy">
                  {contact.email}
                </Link>
                <Link href={contact.whatsappUrl} target="_blank" rel="noreferrer" className="font-semibold text-navy">
                  {contact.whatsapp}
                </Link>
                <Link href={contact.instagramUrl} target="_blank" rel="noreferrer" className="font-semibold text-navy">
                  {contact.instagram}
                </Link>
                <address className="not-italic">
                  {contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <Link
        href={contact.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-sm font-bold text-white shadow-glow transition hover:bg-navy-2"
        aria-label="Conversar com o Instituto Pessoa pelo WhatsApp"
      >
        WA
      </Link>

      <footer className="bg-navy px-5 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>
            Instituto Pessoa - nome de atuação institucional do Centro de Formação em Saúde e
            Assistência Interdisciplinar Ltda.
          </p>
          <p>A ciência acontece por pessoas.</p>
        </div>
      </footer>
    </>
  );
}
