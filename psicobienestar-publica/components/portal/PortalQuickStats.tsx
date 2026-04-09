import Card from "@/components/ui/Card";

type QuickStatItem = {
  label: string;
  value: string;
  helper: string;
};

type PortalQuickStatsProps = {
  items: QuickStatItem[];
};

export default function PortalQuickStats({
  items,
}: PortalQuickStatsProps) {
  return (
    <section className="portal-fade-up grid gap-4 md:grid-cols-3">
      {items.map((item, index) => (
        <Card
          key={item.label}
          className={`portal-card-hover border border-white/70 bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FBFD_100%)] shadow-[0_14px_34px_rgba(15,23,42,0.05)] ${
            index === 0 ? "ring-1 ring-[#DCEAF4]" : ""
          }`}
        >
          <div className="p-5">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-xl font-semibold text-slate-900">
              {item.value}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {item.helper}
            </p>
          </div>
        </Card>
      ))}
    </section>
  );
}