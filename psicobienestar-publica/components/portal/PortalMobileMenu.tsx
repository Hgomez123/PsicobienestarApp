import type { NavItem, UserData } from "@/types/portal";
import SecondaryButton from "@/components/ui/SecondaryButton";

type PortalMobileMenuProps = {
  open: boolean;
  user: UserData | null;
  navItems: NavItem[];
  activeSection: NavItem;
  onClose: () => void;
  onSelectSection: (section: NavItem) => void;
  onOpenLogoutModal: () => void;
};

export default function PortalMobileMenu({
  open,
  user,
  navItems,
  activeSection,
  onClose,
  onSelectSection,
  onOpenLogoutModal,
}: PortalMobileMenuProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Cerrar menú"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm"
      />

      <div className="absolute left-0 top-0 h-full w-[88%] max-w-[340px] overflow-y-auto border-r border-slate-200 bg-white px-5 py-6 shadow-[0_20px_60px_rgba(15,23,42,0.18)] portal-fade-up">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold tracking-[0.18em] text-[#1E5A85]">
              PSICOBIENESTAR
            </p>
            <p className="mt-1 text-xs text-slate-500">Tu espacio personal</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-600"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-[28px] border border-white/70 bg-[linear-gradient(180deg,#EDF5FB_0%,#F9FCFE_100%)] p-5 shadow-[0_12px_30px_rgba(111,152,190,0.10)]">
          <div className="flex items-start gap-4">
            <div className="portal-soft-float flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
              💙
            </div>

            <div className="min-w-0">
              <p className="text-sm text-slate-500">Bienvenido/a</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                {user?.name || "María Fernanda"}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-white/75 p-4">
            <p className="text-sm leading-7 text-slate-600">
              Este es tu espacio para revisar recursos, seguir tu proceso y
              mantener acompañamiento entre sesiones.
            </p>
          </div>
        </div>

        <nav className="mt-6 space-y-2 text-sm">
          {navItems.map((item) => {
            const active = activeSection === item;

            return (
              <button
                key={item}
                onClick={() => {
                  onSelectSection(item);
                  onClose();
                }}
                className={`group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition duration-300 ${
                  active
                    ? "portal-tab-active bg-[#EEF4F8] font-medium text-[#1E5A85]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span>{item}</span>
                <span className="text-xs">{active ? "•" : "›"}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-6 rounded-[24px] bg-[#1E3550] p-5 text-white shadow-[0_20px_45px_rgba(30,53,80,0.18)]">
          <p className="text-sm text-slate-300">Mensaje importante</p>
          <p className="mt-2 text-sm leading-6 text-slate-200">
            Este espacio acompaña tu proceso, pero no sustituye atención de
            emergencia.
          </p>
        </div>

        <div className="mt-6">
          <SecondaryButton
            onClick={() => {
              onClose();
              onOpenLogoutModal();
            }}
            className="w-full justify-center"
          >
            Cerrar sesión
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}