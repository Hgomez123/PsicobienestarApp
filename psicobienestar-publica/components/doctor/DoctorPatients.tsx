"use client";

import { useMemo, useState } from "react";
import { doctorPatients } from "@/data/doctorPortalData";
import { useDoctorPortal } from "@/components/doctor/DoctorPortalContext";

const patientResources = [
  {
    title: "Respiración guiada",
    type: "Audio",
  },
  {
    title: "Registro emocional",
    type: "PDF",
  },
];

const patientRecommendations = [
  {
    type: "Mensaje",
    text: "Observar con calma qué situaciones activan tensión corporal durante la semana.",
  },
  {
    type: "Ejercicio",
    text: "Respiración consciente de 5 minutos una vez al día.",
  },
];

export default function DoctorPatients() {
  const [search, setSearch] = useState("");
  const { selectedPatientId, setSelectedPatientId } = useDoctorPortal();

  const filteredPatients = useMemo(() => {
    return doctorPatients.filter((patient) =>
      patient.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const selectedPatient =
    filteredPatients.find((patient) => patient.id === selectedPatientId) ||
    doctorPatients.find((patient) => patient.id === selectedPatientId) ||
    null;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Pacientes activos</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">18</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Con cita esta semana</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">12</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Check-ins importantes</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">3</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[28px] bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-500">Pacientes</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                Listado general
              </h2>
            </div>

            <button className="rounded-full bg-[#6F98BE] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1E5A85]">
              Nuevo paciente
            </button>
          </div>

          <div className="mt-5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar paciente..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="mt-6 space-y-3">
            {filteredPatients.map((patient) => {
              const active = selectedPatientId === patient.id;

              return (
                <button
                  key={patient.id}
                  onClick={() => setSelectedPatientId(patient.id)}
                  className={`w-full rounded-[22px] border p-4 text-left transition ${
                    active
                      ? "border-[#CFE0EE] bg-[#EEF4F8]"
                      : "border-slate-100 bg-slate-50 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {patient.name}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        {patient.age} años · {patient.modality}
                      </p>
                    </div>

                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                        patient.status === "Activa"
                          ? "bg-white text-[#1E5A85]"
                          : "bg-white text-slate-600"
                      }`}
                    >
                      {patient.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600">
                    Próxima sesión: {patient.nextSession}
                  </p>
                </button>
              );
            })}

            {filteredPatients.length === 0 && (
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                No se encontraron pacientes con ese criterio.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {selectedPatient ? (
            <>
              <div className="rounded-[28px] bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Ficha del paciente</p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                      {selectedPatient.name}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {selectedPatient.age} años · {selectedPatient.modality} ·{" "}
                      {selectedPatient.status}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50">
                      Ver historial
                    </button>
                    <button className="rounded-full bg-[#6F98BE] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1E5A85]">
                      Abrir seguimiento
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">Proceso actual</p>
                    <p className="mt-2 font-medium text-slate-900">
                      {selectedPatient.process}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">Próxima sesión</p>
                    <p className="mt-2 font-medium text-slate-900">
                      {selectedPatient.nextSession}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4 md:col-span-2">
                    <p className="text-sm text-slate-500">Último check-in</p>
                    <p className="mt-2 font-medium text-slate-900">
                      {selectedPatient.lastCheckin}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[28px] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-500">Recomendaciones</p>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight">
                        Asignadas
                      </h3>
                    </div>

                    <button className="rounded-full bg-[#EEF4F8] px-4 py-2 text-sm font-medium text-[#1E5A85]">
                      Nueva
                    </button>
                  </div>

                  <div className="mt-5 space-y-3">
                    {patientRecommendations.map((item, index) => (
                      <div
                        key={`${item.type}-${index}`}
                        className="rounded-2xl bg-slate-50 p-4"
                      >
                        <p className="text-sm text-slate-500">{item.type}</p>
                        <p className="mt-2 text-sm leading-7 text-slate-700">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-500">Recursos</p>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight">
                        Asignados
                      </h3>
                    </div>

                    <button className="rounded-full bg-[#EEF4F8] px-4 py-2 text-sm font-medium text-[#1E5A85]">
                      Asignar
                    </button>
                  </div>

                  <div className="mt-5 space-y-3">
                    {patientResources.map((item, index) => (
                      <div
                        key={`${item.title}-${index}`}
                        className="rounded-2xl bg-slate-50 p-4"
                      >
                        <p className="text-sm text-slate-500">{item.type}</p>
                        <p className="mt-2 font-medium text-slate-900">
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] bg-[#1E3550] p-6 text-white shadow-sm">
                <p className="text-sm text-slate-300">Próximo paso</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                  Seguimiento clínico real
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  Este módulo luego se conectará con objetivos, notas clínicas,
                  check-ins, historial de citas y recursos asignados desde base
                  de datos.
                </p>
              </div>
            </>
          ) : (
            <div className="rounded-[28px] bg-white p-6 shadow-sm">
              <p className="text-slate-500">
                Selecciona un paciente para ver su información.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}