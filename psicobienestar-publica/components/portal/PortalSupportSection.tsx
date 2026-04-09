import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";
import type { SupportCard } from "@/types/portal";

type RecommendationItem = {
  title: string;
  text: string;
};

type SupportCardContent = {
  label: string;
  title: string;
  text: string;
  note: string;
};

type PortalSupportSectionProps = {
  activeSupportCard: SupportCard;
  setActiveSupportCard: React.Dispatch<React.SetStateAction<SupportCard>>;
  supportCards: Record<SupportCard, SupportCardContent>;
  recommendations: RecommendationItem[];
};

export default function PortalSupportSection({
  activeSupportCard,
  setActiveSupportCard,
  supportCards,
  recommendations,
}: PortalSupportSectionProps) {
  return (
    <div className="space-y-5 portal-fade-up min-w-0">
      <Card className="portal-card-hover overflow-hidden border border-white/70 bg-[linear-gradient(180deg,#FDFEFF_0%,#F4F9FC_100%)] shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
        <div className="p-4 sm:p-5 md:p-6 xl:p-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              <Tag>Recomendación de la semana</Tag>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-[28px]">
                Acompañamiento personalizado
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
                Un espacio más claro, cercano y visual para que la psicóloga
                comparta indicaciones, ejercicios y reflexiones importantes
                entre sesiones.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "mensaje", label: "Mensaje" },
                { key: "ejercicio", label: "Ejercicio" },
                { key: "reflexion", label: "Reflexión" },
              ].map((item) => {
                const active = activeSupportCard === item.key;

                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveSupportCard(item.key as SupportCard)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                      active
                        ? "portal-tab-active bg-[#6F98BE] text-white"
                        : "bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-4 xl:mt-8 xl:grid-cols-[1.08fr_0.92fr] xl:gap-6">
            <div className="rounded-[24px] border border-white/80 bg-white/90 p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)] sm:p-6">
              <p className="text-sm text-slate-500">
                {supportCards[activeSupportCard].label}
              </p>

              <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                {supportCards[activeSupportCard].title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-700 md:text-base">
                {supportCards[activeSupportCard].text}
              </p>

              <div className="mt-5 rounded-2xl bg-[#F4F7FA] p-4">
                <p className="text-sm text-slate-500">Nota de acompañamiento</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {supportCards[activeSupportCard].note}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:gap-4">
              <div
                onClick={() => setActiveSupportCard("mensaje")}
                className={`portal-card-hover cursor-pointer rounded-[22px] p-4 sm:p-5 ${
                  activeSupportCard === "mensaje"
                    ? "bg-[#EAF3FA] ring-2 ring-[#6F98BE]/20"
                    : "bg-white"
                }`}
              >
                <p className="text-sm text-slate-500">Mensaje</p>
                <p className="mt-2 text-base font-semibold text-slate-900 sm:text-lg">
                  Observa antes de reaccionar
                </p>
              </div>

              <div
                onClick={() => setActiveSupportCard("ejercicio")}
                className={`portal-card-hover cursor-pointer rounded-[22px] p-4 sm:p-5 xl:ml-6 ${
                  activeSupportCard === "ejercicio"
                    ? "bg-[#EAF3FA] ring-2 ring-[#6F98BE]/20"
                    : "bg-white"
                }`}
              >
                <p className="text-sm text-slate-500">Ejercicio</p>
                <p className="mt-2 text-base font-semibold text-slate-900 sm:text-lg">
                  Respiración consciente · 5 minutos
                </p>
              </div>

              <div
                onClick={() => setActiveSupportCard("reflexion")}
                className={`portal-card-hover cursor-pointer rounded-[22px] p-4 sm:p-5 xl:ml-12 ${
                  activeSupportCard === "reflexion"
                    ? "bg-[#EAF3FA] ring-2 ring-[#6F98BE]/20"
                    : "bg-white"
                }`}
              >
                <p className="text-sm text-slate-500">Reflexión</p>
                <p className="mt-2 text-base font-semibold text-slate-900 sm:text-lg">
                  Comprender también es avanzar
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {recommendations.map((item, index) => (
          <Card
            key={item.title}
            className={`portal-card-hover ${index === 1 ? "bg-[#F7FAFC]" : ""}`}
          >
            <div className="p-4 sm:p-5">
              <p className="text-sm text-slate-500">{item.title}</p>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                {item.text}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}