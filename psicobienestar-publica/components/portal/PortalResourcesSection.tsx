import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";

type ResourceItem = {
  type: string;
  title: string;
  desc: string;
};

type PortalResourcesSectionProps = {
  resources: ResourceItem[];
};

export default function PortalResourcesSection({
  resources,
}: PortalResourcesSectionProps) {
  return (
    <Card className="portal-card-hover border border-white/70 bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FBFD_100%)] shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Recursos para ti</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              Material recomendado
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
              Herramientas pensadas para acompañarte entre sesiones y ayudarte a
              sostener tu proceso con más claridad.
            </p>
          </div>

          <Tag>Personalizado</Tag>
        </div>

        <div className="mt-6 space-y-4">
          {resources.map((item) => (
            <div
              key={item.title}
              className="portal-card-hover rounded-2xl border border-slate-100 bg-slate-50 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#4A7DA8]">
                    {item.type}
                  </p>

                  <p className="mt-2 text-lg font-semibold text-slate-900">
                    {item.title}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.desc}
                  </p>
                </div>

                <button className="shrink-0 rounded-full bg-white px-4 py-2 text-sm text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  Abrir
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}