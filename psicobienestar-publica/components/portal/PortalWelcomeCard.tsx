import type { UserData } from "@/types/portal";

type PortalWelcomeCardProps = {
  user: UserData | null;
};

export default function PortalWelcomeCard({
  user,
}: PortalWelcomeCardProps) {
  return (
    <div className="portal-fade-up portal-card-hover lg:hidden">
      <div className="overflow-hidden rounded-[24px] border border-white/70 bg-[linear-gradient(180deg,#EDF5FB_0%,#F9FCFE_100%)] p-4 shadow-[0_12px_30px_rgba(111,152,190,0.10)] sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="portal-soft-float flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-sm sm:h-14 sm:w-14 sm:text-2xl">
            💙
          </div>

          <div className="min-w-0">
            <p className="text-sm text-slate-500">Bienvenido/a</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 sm:text-xl">
              {user?.name || "María Fernanda"}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-white/75 p-4">
          <p className="text-sm leading-7 text-slate-600">
            Este es tu espacio para revisar recursos, seguir tu proceso y
            mantener acompañamiento entre sesiones.
          </p>
        </div>
      </div>
    </div>
  );
}