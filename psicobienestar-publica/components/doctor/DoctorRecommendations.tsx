"use client";

import { useEffect, useMemo, useState } from "react";
import {
  doctorPatients,
  doctorRecommendationsByPatient,
} from "@/data/doctorPortalData";
import { useDoctorPortal } from "@/components/doctor/DoctorPortalContext";
import type { RecommendationItem } from "@/types/doctor";

export default function DoctorRecommendations() {
  const { selectedPatientId, setSelectedPatientId, selectedPatient } =
    useDoctorPortal();

  const [newType, setNewType] = useState("Mensaje");
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  const [localRecommendations, setLocalRecommendations] = useState<
    Record<number, RecommendationItem[]>
  >(doctorRecommendationsByPatient);

  useEffect(() => {
    setLocalRecommendations((prev) => ({ ...prev }));
  }, [selectedPatientId]);

  const selectedRecommendations = useMemo(() => {
    return localRecommendations[selectedPatientId] || [];
  }, [localRecommendations, selectedPatientId]);

  function handleAddRecommendation() {
    if (!newTitle.trim() || !newContent.trim()) return;

    const newItem: RecommendationItem = {
      id: Date.now(),
      type: newType,
      title: newTitle,
      content: newContent,
      active: true,
    };

    setLocalRecommendations((prev) => ({
      ...prev,
      [selectedPatientId]: [newItem, ...(prev[selectedPatientId] || [])],
    }));

    setNewType("Mensaje");
    setNewTitle("");
    setNewContent("");
  }

  function toggleRecommendation(itemId: number) {
    setLocalRecommendations((prev) => ({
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
          <p className="text-sm text-slate-500">Mensajes activos</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">14</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Ejercicios asignados</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">11</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Reflexiones activas</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">9</p>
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
                    Recomendaciones activas:{" "}
                    {localRecommendations[patient.id]?.filter((x) => x.active)
                      .length || 0}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Nueva recomendación</p>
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
                  <option>Mensaje</option>
                  <option>Ejercicio</option>
                  <option>Reflexión</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-slate-500">Título</label>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                  placeholder="Ejemplo: Observa antes de reaccionar"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-slate-500">Contenido</label>
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="mt-2 min-h-[160px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700 outline-none"
                  placeholder="Escribe el mensaje, ejercicio o reflexión que verá la paciente en su portal."
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={handleAddRecommendation}
                className="rounded-full bg-[#6F98BE] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1E5A85]"
              >
                Guardar recomendación
              </button>

              <button
                onClick={() => {
                  setNewType("Mensaje");
                  setNewTitle("");
                  setNewContent("");
                }}
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Limpiar
              </button>
            </div>
          </div>

          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Recomendaciones actuales</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">
              Visible en portal paciente
            </h3>

            <div className="mt-6 space-y-4">
              {selectedRecommendations.map((item) => (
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
                        {item.content}
                      </p>
                    </div>

                    <button
                      onClick={() => toggleRecommendation(item.id)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        item.active
                          ? "bg-[#EEF4F8] text-[#1E5A85]"
                          : "border border-slate-200 bg-white text-slate-600"
                      }`}
                    >
                      {item.active ? "Activa" : "Inactiva"}
                    </button>
                  </div>
                </div>
              ))}

              {selectedRecommendations.length === 0 && (
                <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                  Este paciente aún no tiene recomendaciones asignadas.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[28px] bg-[#1E3550] p-6 text-white shadow-sm">
            <p className="text-sm text-slate-300">Conexión con portal paciente</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">
              Alimenta acompañamiento personalizado
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              Las recomendaciones creadas aquí serán la base de lo que la
              paciente verá como mensaje, ejercicio y reflexión dentro de su
              espacio personal.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}