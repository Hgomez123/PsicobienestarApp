import Card from "@/components/ui/Card";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";

type AppointmentItem = {
  title: string;
  date: string;
  mode: string;
  status: string;
};

type PortalAppointmentsSectionProps = {
  appointments: AppointmentItem[];
  onOpenSessionDetails: () => void;
  onOpenReschedule: () => void;
};

export default function PortalAppointmentsSection({
  appointments,
  onOpenSessionDetails,
  onOpenReschedule,
}: PortalAppointmentsSectionProps) {
  return (
    <section className="space-y-6">
      <Card>
        <div className="p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-500">Agendar o reagendar</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                Gestiona tus próximas sesiones
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Puedes revisar detalles de tu cita, solicitar cambio o elegir
                una nueva fecha disponible.
              </p>
            </div>

            <div className="flex gap-3">
              <PrimaryButton onClick={onOpenSessionDetails}>
                Ver próxima cita
              </PrimaryButton>

              <SecondaryButton onClick={onOpenReschedule}>
                Agendar / cambiar
              </SecondaryButton>
            </div>
          </div>
        </div>
      </Card>

      {appointments.map((item) => (
        <Card key={item.date}>
          <div className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-500">{item.title}</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  {item.date}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {item.mode} · {item.status}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onOpenSessionDetails}
                  className="rounded-full bg-[#6F98BE] px-4 py-2 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#1E5A85]"
                >
                  Ver detalles
                </button>

                <button
                  onClick={onOpenReschedule}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-50"
                >
                  Solicitar cambio
                </button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </section>
  );
}