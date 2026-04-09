type DoctorDashboardProps = {
  onGoToSchedule: () => void;
  onGoToFollowUp: () => void;
  onGoToPatients: () => void;
};

const stats = [
  {
    label: "Encuentros de hoy",
    value: "5",
    helper: "3 virtuales · 2 presenciales",
  },
  {
    label: "Pacientes acompañados",
    value: "18",
    helper: "12 con cita esta semana",
  },
  {
    label: "Novedades por revisar",
    value: "7",
    helper: "3 requieren atención prioritaria",
  },
  {
    label: "Seguimientos pendientes",
    value: "4",
    helper: "Notas por actualizar hoy",
  },
];

const todayAppointments = [
  {
    patient: "María Fernanda",
    time: "9:00 AM",
    type: "Virtual",
    status: "Confirmada",
    mood: "Ansiosa",
    moodEmoji: "🟠",
    note: "Último check-in: tuvo momentos de ansiedad.",
  },
  {
    patient: "Andrea López",
    time: "11:00 AM",
    type: "Presencial",
    status: "Confirmada",
    mood: "Estable",
    moodEmoji: "🟢",
    note: "Último check-in: se sintió estable durante la semana.",
  },
  {
    patient: "Sofía Ramírez",
    time: "3:00 PM",
    type: "Virtual",
    status: "Pendiente",
    mood: "Necesita hablar",
    moodEmoji: "🔴",
    note: "Indicó que necesita hablar de algo importante.",
  },
];

const priorityAlerts = [
  {
    title: "Paciente con mayor carga emocional",
    patient: "Sofía Ramírez",
    detail: "Sería ideal iniciar la sesión dando espacio para descarga emocional.",
  },
  {
    title: "Seguimiento por actualizar",
    patient: "María Fernanda",
    detail: "Conviene revisar objetivos y tarea activa después de la sesión.",
  },
  {
    title: "Espacio disponible hoy",
    patient: "Agenda",
    detail: "Tienes un bloque libre a la 1:00 PM para reagendar o hacer pausa.",
  },
];

const recentActivity = [
  "Se asignó un ejercicio de respiración a María Fernanda.",
  "Se cargó el recurso “Registro emocional” para Andrea López.",
  "Se actualizó la nota de seguimiento de Sofía Ramírez.",
  "Se creó una nueva cita virtual para Camila Pérez.",
];

const empathyNotes = [
  {
    patient: "María Fernanda",
    note: "Responde mejor cuando se siente escuchada con calma.",
  },
  {
    patient: "Andrea López",
    note: "Le ayuda trabajar ejemplos concretos de límites cotidianos.",
  },
  {
    patient: "Sofía Ramírez",
    note: "Viene con alta carga laboral; conviene priorizar contención al inicio.",
  },
];

export default function DoctorDashboard({
  onGoToSchedule,
  onGoToFollowUp,
  onGoToPatients,
}: DoctorDashboardProps) {
  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FBFD_100%)] p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-500">Jornada clínica</p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
                Encuentros de hoy
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Una vista más cercana de tus sesiones del día, con contexto
                emocional y preparación breve.
              </p>
            </div>

            <button
              onClick={onGoToSchedule}
              className="rounded-full bg-[linear-gradient(180deg,#7EA8C7_0%,#5D8EB5_100%)] px-5 py-3 text-sm font-medium text-white transition hover:opacity-95"
            >
              Preparar jornada
            </button>
          </div>

          <div className="mt-8 space-y-5">
            {todayAppointments.map((item, index) => (
              <div key={`${item.patient}-${item.time}`} className="flex gap-4">
                <div className="flex w-16 flex-col items-center">
                  <div className="rounded-full bg-[#EEF4F8] px-3 py-1 text-xs font-medium text-[#4A7DA8]">
                    {item.time}
                  </div>

                  {index !== todayAppointments.length - 1 && (
                    <div className="mt-3 h-full w-px bg-slate-200" />
                  )}
                </div>

                <div className="flex-1 rounded-[26px] border border-slate-100 bg-white p-5 shadow-sm">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <p className="text-xl font-semibold text-slate-900">
                          {item.patient}
                        </p>
                        <span className="inline-flex rounded-full bg-[#F4F7FA] px-3 py-1 text-xs font-medium text-slate-600">
                          {item.type}
                        </span>
                      </div>

                      <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                        <span>{item.moodEmoji}</span>
                        Último sentimiento: {item.mood}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {item.note}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-2 text-xs font-medium ${
                          item.status === "Confirmada"
                            ? "bg-[#EEF4F8] text-[#1E5A85]"
                            : "border border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        {item.status}
                      </span>

                      <button
                        onClick={onGoToSchedule}
                        className="rounded-full bg-[#F7FAFC] px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                      >
                        Preparar sesión
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[30px] border border-white/70 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
            <p className="text-sm text-slate-500">Alertas con contexto</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Lo que hoy merece tu atención
            </h2>

            <div className="mt-6 space-y-4">
              {priorityAlerts.map((item, index) => (
                <div
                  key={`${item.patient}-${index}`}
                  className="rounded-[22px] bg-[#F8FBFD] p-4"
                >
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {item.patient}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={onGoToFollowUp}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Ir a seguimiento
              </button>

              <button
                onClick={onGoToPatients}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Ver ficha
              </button>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,#F5F8FC_0%,#EEF4F8_100%)] p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
            <p className="text-sm text-slate-500">Espacio para ti</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Bienestar de la jornada
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Entre sesiones, tómate un minuto para respirar, hidratarte y
              cerrar mentalmente el encuentro anterior antes de abrir el
              siguiente.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50">
                Tomar pausa breve
              </button>
              <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50">
                Respiración 1 min
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[30px] border border-white/70 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
          <p className="text-sm text-slate-500">Actividad reciente</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Últimos movimientos
          </h2>

          <div className="mt-6 space-y-3">
            {recentActivity.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[30px] border border-white/70 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
            <p className="text-sm text-slate-500">Notas de empatía</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Recordatorios humanos
            </h2>

            <div className="mt-6 space-y-4">
              {empathyNotes.map((item, index) => (
                <div
                  key={`${item.patient}-${index}`}
                  className="rounded-[22px] bg-[#F8FBFD] p-4"
                >
                  <p className="font-semibold text-slate-900">{item.patient}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[linear-gradient(180deg,#DCEAF4_0%,#EEF5F8_100%)] p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
            <p className="text-sm text-slate-600">Visión de producción</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Panel cálido y operativo
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              En producción, este dashboard puede reunir agenda, señales
              emocionales, recordatorios clínicos y acciones rápidas desde una
              sola vista amable, clara y centrada en las personas.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-[30px] border border-white/70 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500">Resumen del día</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Panorama operativo
            </h2>
          </div>

          <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
            Ver todo
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-\[24px] bg-slate-50 p-5"
            >
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {item.value}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {item.helper}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}