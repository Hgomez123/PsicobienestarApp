import Image from "next/image";

const resources = [
  {
    category: "Ansiedad",
    title: "Cómo identificar señales de ansiedad en tu día a día",
    description:
      "Una guía breve para reconocer síntomas, detonantes y formas iniciales de acompañarte con más calma.",
  },
  {
    category: "Autoestima",
    title: "Pequeños pasos para fortalecer tu bienestar emocional",
    description:
      "Recomendaciones simples para construir una relación más amable contigo y cuidar tu diálogo interno.",
  },
  {
    category: "Relaciones",
    title: "Conversaciones difíciles: cómo abordarlas mejor",
    description:
      "Ideas prácticas para comunicar necesidades, poner límites y cuidar vínculos importantes.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7FAFC] text-slate-800">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center">
            <Image
              src="/Logo.jpeg"
              alt="Logo de Psicobienestar"
              width={350}
              height={200}
              className="h-20 w-auto object-contain"
              priority
            />
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a href="#inicio" className="transition hover:text-slate-900">
              Inicio
            </a>
            <a href="#servicios" className="transition hover:text-slate-900">
              Servicios
            </a>
            <a href="#nosotros" className="transition hover:text-slate-900">
              Nosotros
            </a>
            <a href="#recursos" className="transition hover:text-slate-900">
              Recursos
            </a>
            <a href="#contacto" className="transition hover:text-slate-900">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 md:inline-flex"
            >
              Portal del paciente
            </a>
            <button className="rounded-full bg-[#6F98BE] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1E5A85]">
              Agendar cita
            </button>
          </div>
        </div>
      </header>

      <section id="inicio" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-[#C9DCEE] bg-[#EEF4F8] px-4 py-1.5 text-xs font-medium text-[#4A7DA8]">
              Atención psicológica presencial y virtual
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Un espacio seguro para cuidar tu salud mental y emocional
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              PSICOBIENESTAR ofrece acompañamiento psicológico con un enfoque
              humano, profesional y cercano para ayudarte a transitar tus
              procesos con confianza.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-[#6F98BE] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1E5A85]">
                Agendar cita
              </button>
              <button className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                Conocer servicios
              </button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-2xl font-semibold">+500</p>
                <p className="mt-1 text-sm text-slate-500">Pacientes atendidos</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-2xl font-semibold">10+</p>
                <p className="mt-1 text-sm text-slate-500">Años de experiencia</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-2xl font-semibold">100%</p>
                <p className="mt-1 text-sm text-slate-500">Confidencialidad</p>
              </div>
            </div>
          </div>

          <div className="rounded-\[32px] border border-white/70 bg-[linear-gradient(180deg,#EAF2F8_0%,#FDFEFF_100%)] p-5 shadow-[0_25px_80px_rgba(15,23,42,0.10)]">
            <div className="rounded-[28px] bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Primera sesión</p>
              <h2 className="mt-2 text-2xl font-semibold">Reserva tu espacio</h2>

              <div className="mt-6 space-y-3">
                <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500">
                  Nombre completo
                </div>
                <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500">
                  Correo electrónico
                </div>
                <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500">
                  Modalidad
                </div>
                <button className="w-full rounded-2xl bg-[#6F98BE] py-4 text-white transition hover:bg-[#1E5A85]">
                  Solicitar cita
                </button>
              </div>
            </div>

            <div className="relative mt-6 pl-0 sm:pl-8">
              <div className="relative z-10 rounded-[28px] bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Atención cercana</p>
                <p className="mt-2 text-lg font-semibold">Enfoque humano y ético</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Un diseño pensado para transmitir confianza, claridad y calma
                  desde el primer contacto.
                </p>
              </div>

              <div className="relative -mt-6 ml-auto w-[88%] rounded-[28px] bg-[#F2F7FB] p-5 shadow-md sm:-mt-10">
                <p className="text-sm text-[#5D84A8]">Experiencia</p>
                <p className="mt-2 text-lg font-semibold">Ambiente moderno</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Colores suaves, estilo limpio y una experiencia visual
                  profesional para la clínica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="servicios"
        className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#4A7DA8]">
            Servicios
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Atención psicológica cercana para distintas necesidades
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Una presentación clara ayuda a que cada persona identifique el
            acompañamiento que necesita con tranquilidad y confianza.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-[30px] bg-white p-7 shadow-sm">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4F8] text-xl text-[#1E5A85]">
              🧠
            </div>
            <h3 className="text-xl font-semibold">Terapia individual</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Acompañamiento psicológico para ansiedad, estrés, duelo,
              autoestima y procesos de crecimiento personal.
            </p>
          </div>

          <div className="rounded-[30px] bg-white p-7 shadow-sm">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4F8] text-xl text-[#1E5A85]">
              🤝
            </div>
            <h3 className="text-xl font-semibold">Terapia de pareja</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Un espacio cuidado para trabajar comunicación, límites, resolución
              de conflictos y fortalecimiento del vínculo.
            </p>
          </div>

          <div className="rounded-[30px] bg-white p-7 shadow-sm">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4F8] text-xl text-[#1E5A85]">
              💙
            </div>
            <h3 className="text-xl font-semibold">
              Bienestar emocional en adolescencia
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Atención especializada para acompañar emociones, autoestima y
              desarrollo personal en esta etapa.
            </p>
          </div>
        </div>
      </section>

      <section
        id="nosotros"
        className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14"
      >
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] bg-[#F4F7FA] p-8 md:p-10">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#4E7BA3]">
              Nosotros
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Un equipo que acompaña desde la empatía y la confianza
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              PSICOBIENESTAR busca ofrecer un espacio profesional, humano y
              seguro para acompañar procesos emocionales desde una atención
              cercana, ética y confidencial.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Atención</p>
                <p className="mt-1 font-semibold">Presencial y virtual</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Enfoque</p>
                <p className="mt-1 font-semibold">Humano y confidencial</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="overflow-hidden rounded-[30px] bg-white shadow-sm">
              <div className="flex h-56 items-center justify-center bg-[linear-gradient(180deg,#DCEAF6_0%,#F6FAFD_100%)] text-6xl text-[#6F98BE]">
                👩‍⚕️
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">Dra. MARIA CASTILLO GARCIA </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Psicología clínica
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[30px] bg-white shadow-sm">
              <div className="flex h-56 items-center justify-center bg-[linear-gradient(180deg,#DCEAF6_0%,#F6FAFD_100%)] text-6xl text-[#6F98BE]">
                👩
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">Lic. Sofía Ramírez</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Terapia de pareja y familia
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[30px] bg-white shadow-sm">
              <div className="flex h-56 items-center justify-center bg-[linear-gradient(180deg,#DCEAF6_0%,#F6FAFD_100%)] text-6xl text-[#6F98BE]">
                👨
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">Lic. Daniel Herrera</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Psicología infantil y adolescente
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="recursos"
        className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#4A7DA8]">
            Recursos
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Contenido para acompañar el bienestar emocional
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Una sección pensada para compartir consejos, reflexiones y material
            útil para pacientes y personas interesadas en salud mental.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {resources.map((item) => (
            <article
              key={item.title}
              className="rounded-[30px] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex rounded-full bg-[#EEF4F8] px-3 py-1 text-xs font-medium text-[#4A7DA8]">
                {item.category}
              </span>
              <h3 className="mt-4 text-xl font-semibold leading-8">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
              <button className="mt-6 text-sm font-medium text-[#1E5A85]">
                Leer más
              </button>
            </article>
          ))}
        </div>
      </section>

      <section
        id="contacto"
        className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14"
      >
        <div className="grid gap-6 rounded-[36px] bg-[#1E3550] p-8 text-white md:grid-cols-2 lg:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
              Contacto
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Pedir ayuda también es un acto de valentía
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-200">
              Un espacio pensado para facilitar el contacto y reforzar una
              sensación de acompañamiento, cercanía y seguridad.
            </p>

            <div className="mt-8 space-y-4 text-sm text-slate-200">
              <div className="flex items-center gap-3">
                <span>📞</span>
                <span>+502 0000-0000</span>
              </div>
              <div className="flex items-center gap-3">
                <span>📍</span>
                <span>Zona 10, Ciudad de Guatemala</span>
              </div>
              <div className="flex items-center gap-3">
                <span>🕒</span>
                <span>Lunes a sábado · 8:00 AM a 6:00 PM</span>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] bg-white p-6 text-slate-800">
            <p className="text-lg font-semibold">Solicita información</p>
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500">
                Nombre
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500">
                Correo o teléfono
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500">
                Mensaje
              </div>
              <button className="w-full rounded-2xl bg-[#6F98BE] py-4 text-white transition hover:bg-[#1E5A85]">
                Enviar solicitud
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[1.1fr_0.9fr_0.9fr] lg:px-8">
          <div>
            <Image
              src="/Logo.jpeg"
              alt="Logo de Psicobienestar"
              width={340}
              height={200}
              className="h-16 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
              Acompañamiento psicológico profesional con una atención cercana,
              ética y enfocada en el bienestar emocional.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4A7DA8]">
              Navegación
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <a href="#inicio" className="block hover:text-slate-900">
                Inicio
              </a>
              <a href="#servicios" className="block hover:text-slate-900">
                Servicios
              </a>
              <a href="#nosotros" className="block hover:text-slate-900">
                Nosotros
              </a>
              <a href="#recursos" className="block hover:text-slate-900">
                Recursos
              </a>
              <a href="/portal" className="block hover:text-slate-900">
                Portal del paciente
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4A7DA8]">
              Contacto
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>+502 0000-0000</p>
              <p>info@psicobienestar.com</p>
              <p>Zona 10, Ciudad de Guatemala</p>
              <p>Instagram: @gt.psicobienestar</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}