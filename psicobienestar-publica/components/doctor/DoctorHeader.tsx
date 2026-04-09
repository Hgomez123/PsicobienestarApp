type DoctorHeaderProps = {
  activeSection: string;
};

export default function DoctorHeader({
  activeSection,
}: DoctorHeaderProps) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm text-slate-500">Hola, doctora</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          {activeSection}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
          Administra pacientes, agenda, recomendaciones y seguimiento clínico.
        </p>
      </div>

      <button className="rounded-full bg-[#6F98BE] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1E5A85]">
        Nueva acción
      </button>
    </header>
  );
}