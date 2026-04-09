import Card from "@/components/ui/Card";

type GoalItem = {
  id: number;
  text: string;
  done: boolean;
};

type PortalProcessPageSectionProps = {
  goals: GoalItem[];
  showTaskDetails: boolean;
  onToggleGoal: (id: number) => void;
  onToggleTaskDetails: () => void;
};

export default function PortalProcessPageSection({
  goals,
  showTaskDetails,
  onToggleGoal,
  onToggleTaskDetails,
}: PortalProcessPageSectionProps) {
  return (
    <section className="grid gap-6 xl:grid-cols-3">
      <Card>
        <div className="p-6">
          <p className="text-sm text-slate-500">Objetivos actuales</p>
          <div className="mt-4 space-y-3">
            {goals.map((goal) => (
              <button
                key={goal.id}
                onClick={() => onToggleGoal(goal.id)}
                className={`flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left text-sm transition ${
                  goal.done
                    ? "bg-[#EEF4F8] text-[#1E5A85]"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="mt-0.5">{goal.done ? "✓" : "○"}</span>
                <span>{goal.text}</span>
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-slate-500">Tarea activa</p>
            <button
              onClick={onToggleTaskDetails}
              className="text-sm font-medium text-[#1E5A85] transition hover:text-[#6F98BE]"
            >
              {showTaskDetails ? "Ocultar" : "Ver más"}
            </button>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-700">
            Registrar durante la semana tres momentos en los que aparezca
            tensión corporal.
          </p>

          {showTaskDetails && (
            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">
              Anota qué estaba ocurriendo, qué pensaste en ese momento y cómo
              respondió tu cuerpo.
            </div>
          )}
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <p className="text-sm text-slate-500">Última nota</p>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            Has mostrado mayor capacidad para identificar emociones y expresar
            necesidades con más claridad.
          </p>
        </div>
      </Card>
    </section>
  );
}