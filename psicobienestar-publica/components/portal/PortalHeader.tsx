import type { NavItem, UserData } from "@/types/portal";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";

type PortalHeaderProps = {
  user: UserData | null;
  activeSection: NavItem;
  onOpenSessionDetails: () => void;
  onOpenLogoutModal: () => void;
  onOpenMobileMenu: () => void;
};

export default function PortalHeader({
  user,
  activeSection,
  onOpenSessionDetails,
  onOpenLogoutModal,
  onOpenMobileMenu,
}: PortalHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#F7FAFC]/95 px-4 py-4 backdrop-blur md:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="mt-1 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
            aria-label="Abrir menú"
          >
            ☰
          </button>

          <div className="portal-fade-up">
            <p className="text-sm text-slate-500">
              Hola, {user?.name?.split(" ")[0] || "María"}
            </p>

            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {activeSection === "Inicio"
                ? "Bienvenida a tu espacio personal"
                : activeSection}
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
              Aquí encontrarás recomendaciones, recursos y seguimiento pensado
              para acompañarte entre sesiones.
            </p>
          </div>
        </div>

        <div className="portal-fade-up flex flex-wrap items-center gap-3">
          <div className="hidden rounded-2xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm md:block">
            🔔 2 recordatorios
          </div>

          <PrimaryButton onClick={onOpenSessionDetails}>
            Ver próxima cita
          </PrimaryButton>

          <div className="hidden sm:block">
            <SecondaryButton
              onClick={onOpenLogoutModal}
              className="whitespace-nowrap"
            >
              Cerrar sesión
            </SecondaryButton>
          </div>
        </div>
      </div>
    </header>
  );
}