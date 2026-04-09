import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";

type RecommendationItem = {
  title: string;
  text: string;
};

type PortalRecommendationsSectionProps = {
  recommendations: RecommendationItem[];
};

export default function PortalRecommendationsSection({
  recommendations,
}: PortalRecommendationsSectionProps) {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      {recommendations.map((item) => (
        <Card key={item.title}>
          <div className="p-6">
            <Tag>Recomendación</Tag>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight">
              {item.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {item.text}
            </p>
          </div>
        </Card>
      ))}

      <Card>
        <div className="p-6">
          <Tag>Próximo enfoque</Tag>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">
            Observación emocional diaria
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Durante esta semana, intenta notar cuándo cambia tu energía, qué lo
            provoca y cómo reacciona tu cuerpo.
          </p>
        </div>
      </Card>
    </section>
  );
}