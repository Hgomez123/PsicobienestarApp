"use client";

import { useEffect, useMemo, useState } from "react";
import {
  doctorPatients,
  doctorGoalsByPatient,
  doctorTasksByPatient,
  doctorNotesByPatient,
} from "@/data/doctorPortalData";
import { useDoctorPortal } from "@/components/doctor/DoctorPortalContext";
import type { Goal } from "@/types/doctor";

export default function DoctorFollowUp() {
  const { selectedPatientId, setSelectedPatientId, selectedPatient } =
    useDoctorPortal();

  const [selectedGoals, setSelectedGoals] = useState<Goal[]>(
    doctorGoalsByPatient[selectedPatientId] || []
  );
  const [task, setTask] = useState(doctorTasksByPatient[selectedPatientId] || "");
  const [latestNote, setLatestNote] = useState(
    doctorNotesByPatient[selectedPatientId] || ""
  );

  useEffect(() => {
    setSelectedGoals(doctorGoalsByPatient[selectedPatientId] || []);
    setTask(doctorTasksByPatient[selectedPatientId] || "");
    setLatestNote(doctorNotesByPatient[selectedPatientId] || "");
  }, [selectedPatientId]);

  function toggleGoal(goalId: number) {
    setSelectedGoals((prev) =>
      prev.map((goal) =>
        goal.id === goalId ? { ...goal, done: !goal.done } : goal
      )
    );
  }

  const progressPercent = useMemo(() => {
    if (selectedGoals.length === 0) return 0;

    return Math.round(
      (selectedGoals.filter((goal) => goal.done).length / selectedGoals.length) *
        100
    );
  }, [selectedGoals]);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Pacientes en seguimiento</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">18</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Objetivos activos</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">41</p>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Notas recientes</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">9</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Seguimiento</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            Pacientes en proceso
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
                    {patient.process}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-500">Proceso del paciente</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  {selectedPatient.name}
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {selectedPatient.process}
                </p>
              </div>

              <div className="min-w-[190px] rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Progreso actual</p>
                <div className="mt-3 h-3 rounded-full bg-white">
                  <div
                    className="h-3 rounded-full bg-[#6F98BE] transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="mt-2 text-sm font-medium text-slate-700">
                  {progressPercent}% completado
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Objetivos</p>

                <div className="mt-4 space-y-3">
                  {selectedGoals.map((goal) => (
                    <button
                      key={goal.id}
                      onClick={() => toggleGoal(goal.id)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                        goal.done
                          ? "bg-[#EEF4F8] text-[#1E5A85]"
                          : "bg-white text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <span className="mt-0.5 text-base">
                        {goal.done ? "✓" : "○"}
                      </span>
                      <span>{goal.text}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Tarea activa</p>
                <textarea
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className="mt-4 min-h-[180px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-slate-700 outline-none"
                />
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Última nota</p>
                <textarea
                  value={latestNote}
                  onChange={(e) => setLatestNote(e.target.value)}
                  className="mt-4 min-h-[180px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-slate-700 outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-full bg-[#6F98BE] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1E5A85]">
                Guardar seguimiento
              </button>

              <button className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                Ver historial clínico
              </button>
            </div>
          </div>

          <div className="rounded-[28px] bg-[#1E3550] p-6 text-white shadow-sm">
            <p className="text-sm text-slate-300">Conexión con portal paciente</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">
              Este módulo alimenta “Mi proceso”
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              Los objetivos, la tarea activa, el progreso y la última nota son
              la base conceptual de lo que luego verá el paciente en su portal.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}