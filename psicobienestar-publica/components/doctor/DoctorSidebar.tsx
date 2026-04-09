type DoctorSidebarProps = {
  navItems: string[];
  activeSection: string;
  onSelectSection: (section: string) => void;
};

export default function DoctorSidebar({
  navItems,
  activeSection,
  onSelectSection,
}: DoctorSidebarProps) {
  return (
    <aside className="hidden w-[280px] flex-col border-r border-slate-200 bg-white px-6 py-8 lg:flex">
      <div>
        <p className="text-lg font-semibold tracking-[0.18em] text-[#1E5A85]">
          PSICOBIENESTAR
        </p>
        <p className="mt-1 text-xs text-slate-500">Portal profesional</p>
      </div>

      <nav className="mt-10 space-y-2 text-sm">
        {navItems.map((item) => {
          const active = activeSection === item;

          return (
            <button
              key={item}
              onClick={() => onSelectSection(item)}
              className={`w-full rounded-2xl px-4 py-3 text-left transition ${
                active
                  ? "bg-[#EEF4F8] font-medium text-[#1E5A85]"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[24px] bg-[#1E3550] p-5 text-white">
        <p className="text-sm text-slate-300">Estado del sistema</p>
        <p className="mt-2 text-sm">Operativo</p>
      </div>
    </aside>
  );
}