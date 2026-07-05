export function ContactForm() {
  const interests = [
    "Formação",
    "Consultoria",
    "Pesquisa",
    "Literacia",
    "Advocacy",
    "Parceria institucional",
    "Outro"
  ];

  return (
    <form
      className="grid gap-4 rounded-[8px] border border-white/12 bg-white p-5 shadow-soft md:grid-cols-2"
      action="https://formspree.io/f/substitua-aqui"
      method="POST"
    >
      <label className="grid gap-2 text-sm font-semibold text-navy">
        Nome
        <input className="rounded-md border border-navy/15 px-4 py-3 font-normal" name="nome" required />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy">
        Instituição
        <input className="rounded-md border border-navy/15 px-4 py-3 font-normal" name="instituicao" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy">
        E-mail
        <input
          className="rounded-md border border-navy/15 px-4 py-3 font-normal"
          name="email"
          type="email"
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy">
        WhatsApp
        <input className="rounded-md border border-navy/15 px-4 py-3 font-normal" name="whatsapp" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy md:col-span-2">
        Interesse
        <select className="rounded-md border border-navy/15 px-4 py-3 font-normal" name="interesse">
          {interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy md:col-span-2">
        Mensagem
        <textarea
          className="min-h-32 rounded-md border border-navy/15 px-4 py-3 font-normal"
          name="mensagem"
          required
        />
      </label>
      <div className="md:col-span-2">
        <button
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-white transition hover:bg-navy-2 sm:w-auto"
          type="submit"
        >
          Enviar mensagem
        </button>
      </div>
    </form>
  );
}
