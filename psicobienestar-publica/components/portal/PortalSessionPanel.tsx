import Card from "@/components/ui/Card";
import PrimaryButton from "@/components/ui/PrimaryButton";

type PortalSessionPanelProps = {
  checkinOptions: string[];
  selectedCheckin: string;
  checkinSent: boolean;
  onSelectCheckin: (option: string) => void;
  onSendCheckin: () => void;
  onOpenSessionDetails: () => void;
  onOpenReschedule: () => void;
};

export default function PortalSessionPanel({
  checkinOptions,
  selectedCheckin,
  checkinSent,
  onSelectCheckin,
  onSendCheckin,
  onOpenSessionDetails,
  onOpenReschedule,
}: PortalSessionPanelProps) {
  return (
    <div className="space-y-6 portal-fade-up min-w-0">
      <Card className="portal-card-hover border border-[#DCEAF4] bg-[linear-gradient(180deg,#FFFFFF_0%,#F7FBFE_100%)] shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
        <div className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="inline-flex rounded-full bg-[#EEF4F8] px-3 py-1 text-xs font-medium text-[#4A7DA8]">
                Confirmada
              </div>

              <p className="mt-3 text-sm text-slate-500">Próxima sesión</p>
              <p className="mt-1 text-xl font-semibold leading-tight text-slate-900 md:text-2xl">
                Viernes 12 de abril · 4:00 PM
              </p>
            </div>

            <button
              onClick={onOpenSessionDetails}
              className="portal-soft-float shrink-0 rounded-2xl bg-[#EEF4F8] p-3 text-xl transition duration-300 hover:scale-105"
            >
              📅
            </button>
          </div>

          <div className="mt-5 rounded-2xl bg-white p-4 text-sm text-slate-600 shadow-sm">
            Modalidad virtual · enlace disponible 15 minutos antes.
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={onOpenSessionDetails}
              className="rounded-full bg-[#6F98BE] px-4 py-2 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#1E5A85]"
            >
              Ver detalles
            </button>

            <button
              onClick={onOpenReschedule}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Solicitar cambio
            </button>
          </div>
        </div>
      </Card>

      <Card className="portal-card-hover bg-[linear-gradient(180deg,#1E3550_0%,#23415F_100%)] text-white shadow-[0_20px_45px_rgba(30,53,80,0.18)]">
        <div className="p-6">
          <p className="text-sm text-slate-300">Check-in emocional</p>
          <h3 className="mt-2 text-xl font-semibold">
            ¿Cómo te sentiste esta semana?
          </h3>

          <div className="mt-5 space-y-3">
            {checkinOptions.map((option) => {
              const active = selectedCheckin === option;

              return (
                <button
                  key={option}
                  onClick={() => onSelectCheckin(option)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition duration-300 ${
                    active
                      ? "border-white/40 bg-white text-[#1E3550] shadow-sm"
                      : "border-white/10 bg-white/5 text-slate-100 hover:bg-white/10 hover:translate-x-1"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {checkinSent ? (
            <div className="mt-4 rounded-2xl bg-white/10 px-4 py-3 text-sm text-[#fafbfd]">
              Tu check-in fue enviado correctamente.
            </div>
          ) : null}

                    <button
              onClick={onSendCheckin}
              className="mt-5 w-full rounded-full bg-white px-5 py-3 text-sm font-medium text-[#1E3550] transition duration-300 hover:-translate-y-0.5 hover:bg-slate-100"
            >
              Enviar check-in
            </button>
        </div>
      </Card>
    </div>
  );
}