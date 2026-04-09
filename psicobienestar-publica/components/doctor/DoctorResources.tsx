"use client";

import { useMemo, useState } from "react";
import {
  doctorPatients,
  doctorResourcesByPatient,
} from "@/data/doctorPortalData";
import { useDoctorPortal } from "@/components/doctor/DoctorPortalContext";
import type { ResourceItem } from "@/types/doctor";

export default function DoctorResources() {
  const { selectedPatientId, setSelectedPatientId, selectedPatient } =
    useDoctorPortal();

  const [newType, setNewType] = useState("Audio");
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const [localResources, setLocalResources] = useState<Record<number, ResourceItem[]>>(
    doctorResourcesByPatient
  );

  const selectedResources = useMemo(() => {
    return localResources[selectedPatientId] || [];
  }, [localResources, selectedPatientId]);

  function handleAddResource() {
    if (!newTitle.trim() || !newDesc.trim()) return;

    const newItem: ResourceItem = {
      id: Date.now(),
      type: newType,
      title: newTitle,
      desc: newDesc,
      active: true,
    };

    setLocalResources((prev) => ({
      ...prev,
      [selectedPatientId]: [newItem, ...(prev[selectedPatientId] || [])],
    }));

    setNewType("Audio");
    setNewTitle("");
    setNewDesc("");
  }

  function toggleResource(itemId: number) {
    setLocalResources((prev) => ({
      ...prev,
      [selectedPatientId]: (prev[selectedPatientId] || []).map((item) =>
        item.id === itemId ? { ...item, active: !item.active } : item
      ),
    }));
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Recursos activos</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">16</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">PDFs asignados</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">7</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Audios activos</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">5</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Pacientes</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            Selección
          </h2>

          <div className="mt-6 space-y-3">
            {doctorPatients.map((patient) => {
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
                  <p className="font-semibold text-slate-900">{patient.name}</p>
                  <p className="mt-1 text-sm text-slate-600">
                    Recursos activos:{" "}
                    {localResources[patient.id]?.filter((x) => x.active).length || 0}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Asignar recurso</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              {selectedPatient.name}
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-slate-500">Tipo</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                >
                  <option>Audio</option>
                  <option>PDF</option>
                  <option>Lectura</option>
                  <option>Video</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-slate-500">Título</label>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                  placeholder="Ejemplo: Respiración guiada"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-slate-500">Descripción</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="mt-2 min-h-[150px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700 outline-none"
                  placeholder="Describe brevemente el recurso que verá la paciente."
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={handleAddResource}
                className="rounded-full bg-[#6F98BE] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1E5A85]"
              >
                Guardar recurso
              </button>

              <button
                onClick={() => {
                  setNewType("Audio");
                  setNewTitle("");
                  setNewDesc("");
                }}
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Limpiar
              </button>
            </div>
          </div>

          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Recursos actuales</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">
              Visible en portal paciente
            </h3>

            <div className="mt-6 space-y-4">
              {selectedResources.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[22px] border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{item.type}</p>
                      <p className="mt-1 text-lg font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-700">
                        {item.desc}
                      </p>
                    </div>

                    <button
                      onClick={() => toggleResource(item.id)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        item.active
                          ? "bg-[#EEF4F8] text-[#1E5A85]"
                          : "border border-slate-200 bg-white text-slate-600"
                      }`}
                    >
                      {item.active ? "Activo" : "Inactivo"}
                    </button>
                  </div>
                </div>
              ))}

              {selectedResources.length === 0 && (
                <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                  Este paciente aún no tiene recursos asignados.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[28px] bg-[#1E3550] p-6 text-white shadow-sm">
            <p className="text-sm text-slate-300">Conexión con portal paciente</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">
              Alimenta recursos visibles del paciente
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              Los recursos creados y asignados aquí serán la base de lo que la
              paciente verá en “Recursos para ti” y “Mis recursos”.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}