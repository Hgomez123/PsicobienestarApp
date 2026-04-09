import Card from "@/components/ui/Card";

type GoalItem = {
  id: number;
  text: string;
  done: boolean;
};

type PortalProcessSectionProps = {
  progressPercent: number;
  goals: GoalItem[];
  showTaskDetails: boolean;
  onToggleGoal: (id: number) => void;
  onToggleTaskDetails: () => void;
};

export default function PortalProcessSection({
  progressPercent,
  goals,
  showTaskDetails,
  onToggleGoal,
  onToggleTaskDetails,
}: PortalProcessSectionProps) {
  return (
    <Card className="portal-card-hover bg-[linear-gradient(180deg,#FDFEFF_0%,#F2F7FB_100%)] shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
      <div className="p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500">Mi proceso</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              Objetivos y seguimiento
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
              Un resumen visual de tus avances, tareas activas y notas clave del
              acompañamiento.
            </p>
          </div>

          <div className="min-w-[190px] rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Progreso actual</p>
            <div className="mt-3 h-3 rounded-full bg-slate-100">
              <div
                className="h-3 rounded-full bg-[#6F98BE] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="mt-2 text-sm font-medium text-slate-700">
              {progressPercent}% completado
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="portal-card-hover rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Objetivos actuales</p>

            <div className="mt-4 space-y-3">
              {goals.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => onToggleGoal(goal.id)}
                  className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                    goal.done
                      ? "bg-[#EEF4F8] text-[#1E5A85]"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="mt-0.5 text-base">
                    {goal.done ? "✓" : "○"}
                  </span>
                  <span>{goal.text}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="portal-card-hover rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-slate-500">Tarea activa</p>
              <button
                onClick={onToggleTaskDetails}
                className="text-sm font-medium text-[#1E5A85] transition hover:text-[#6F98BE]"
              >
                {showTaskDetails ? "Ocultar" : "Ver más"}
              </button>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-700">
              Registrar durante la semana tres momentos en los que aparezca
              tensión corporal.
            </p>

            {showTaskDetails && (
              <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                Anota qué estaba ocurriendo, qué pensaste en ese momento y cómo
                respondió tu cuerpo. Este registro ayudará a identificar
                patrones con más claridad en la siguiente sesión.
              </div>
            )}
          </div>

          <div className="portal-card-hover rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Última nota</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Has mostrado mayor capacidad para identificar lo que sientes y dar
              nombre a algunas sensaciones. Seguiremos reforzando herramientas
              con suavidad y constancia.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}