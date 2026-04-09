"use client";

import { useState } from "react";
import { useDoctorPortal } from "@/components/doctor/DoctorPortalContext";

type DoctorScheduleProps = {
  onGoToPatients: () => void;
  onGoToFollowUp: () => void;
};

const weekDays = [
  { day: "Lun", date: "08" },
  { day: "Mar", date: "09" },
  { day: "Mié", date: "10" },
  { day: "Jue", date: "11" },
  { day: "Vie", date: "12" },
];

const timeSlots = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

const appointments = [
  {
    patient: "María Fernanda",
    day: "Vie",
    time: "9:00 AM",
    type: "Virtual",
    status: "Confirmada",
  },
  {
    patient: "Andrea López",
    day: "Vie",
    time: "11:00 AM",
    type: "Presencial",
    status: "Confirmada",
  },
  {
    patient: "Sofía Ramírez",
    day: "Jue",
    time: "3:00 PM",
    type: "Virtual",
    status: "Pendiente",
  },
];

const blockedSlots = [
  { day: "Mié", time: "10:00 AM", reason: "Bloqueo manual" },
  { day: "Jue", time: "1:00 PM", reason: "Descanso" },
];

type Appointment = {
  patient: string;
  day: string;
  time: string;
  type: string;
  status: string;
};

type BlockedSlot = {
  day: string;
  time: string;
  reason: string;
};

type SlotResult =
  | { type: "appointment"; data: Appointment }
  | { type: "blocked"; data: BlockedSlot }
  | { type: "available"; data: null };

type SimpleModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

function SimpleModal({
  open,
  title,
  onClose,
  children,
}: SimpleModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[28px] bg-white p-6 shadow-[0_25px_80px_rgba(15,23,42,0.25)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Portal profesional</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              {title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50"
          >
            Cerrar
          </button>
        </div>

        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

export default function DoctorSchedule({
  onGoToPatients,
  onGoToFollowUp,
}: DoctorScheduleProps) {
  const { selectedPatient } = useDoctorPortal();

  const [newAppointmentOpen, setNewAppointmentOpen] = useState(false);
  const [blockScheduleOpen, setBlockScheduleOpen] = useState(false);

  const [selectedDay, setSelectedDay] = useState(weekDays[0].day);
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);
  const [selectedModality, setSelectedModality] = useState("Virtual");

  const [blockDay, setBlockDay] = useState(weekDays[0].day);
  const [blockTime, setBlockTime] = useState(timeSlots[0]);
  const [blockReason, setBlockReason] = useState("Bloqueo manual");

  function getSlot(day: string, time: string): SlotResult {
    const appointment = appointments.find(
      (item) => item.day === day && item.time === time
    );

    if (appointment) {
      return {
        type: "appointment",
        data: appointment,
      };
    }

    const blocked = blockedSlots.find(
      (item) => item.day === day && item.time === time
    );

    if (blocked) {
      return {
        type: "blocked",
        data: blocked,
      };
    }

    return {
      type: "available",
      data: null,
    };
  }

  return (
    <div className="space-y-6">
      <SimpleModal
        open={newAppointmentOpen}
        title="Nueva cita"
        onClose={() => setNewAppointmentOpen(false)}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm text-slate-500">Paciente</label>
            <input
              value={selectedPatient.name}
              disabled
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-700 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-slate-500">Modalidad</label>
            <select
              value={selectedModality}
              onChange={(e) => setSelectedModality(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
            >
              <option>Virtual</option>
              <option>Presencial</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-slate-500">Día</label>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
            >
              {weekDays.map((item) => (
                <option key={item.day} value={item.day}>
                  {item.day} {item.date}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-slate-500">Hora</label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
            >
              {timeSlots.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          Se creará una cita para <strong>{selectedPatient.name}</strong> el{" "}
          <strong>{selectedDay}</strong> a las <strong>{selectedTime}</strong> en
          modalidad <strong>{selectedModality}</strong>.
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            className="rounded-full bg-[#6F98BE] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1E5A85]"
            onClick={() => setNewAppointmentOpen(false)}
          >
            Guardar cita
          </button>

          <button
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            onClick={() => setNewAppointmentOpen(false)}
          >
            Cancelar
          </button>
        </div>
      </SimpleModal>

      <SimpleModal
        open={blockScheduleOpen}
        title="Bloquear horario"
        onClose={() => setBlockScheduleOpen(false)}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm text-slate-500">Día</label>
            <select
              value={blockDay}
              onChange={(e) => setBlockDay(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
            >
              {weekDays.map((item) => (
                <option key={item.day} value={item.day}>
                  {item.day} {item.date}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-slate-500">Hora</label>
            <select
              value={blockTime}
              onChange={(e) => setBlockTime(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
            >
              {timeSlots.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="text-sm text-slate-500">Motivo</label>
            <input
              value={blockReason}
              onChange={(e) => setBlockReason(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
              placeholder="Ejemplo: reunión, descanso, capacitación"
            />
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          Se bloqueará el horario del <strong>{blockDay}</strong> a las{" "}
          <strong>{blockTime}</strong> con motivo: <strong>{blockReason}</strong>.
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            className="rounded-full bg-[#1E3550] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#16283c]"
            onClick={() => setBlockScheduleOpen(false)}
          >
            Confirmar bloqueo
          </button>

          <button
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            onClick={() => setBlockScheduleOpen(false)}
          >
            Cancelar
          </button>
        </div>
      </SimpleModal>

      <section className="rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FBFD_100%)] p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500">Agenda profesional</p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
              Sesiones y disponibilidad
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Organiza citas, detecta espacios libres y prepara encuentros del
              día con una vista clara y centrada en tu paciente activo.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
              onClick={() => setBlockScheduleOpen(true)}
            >
              Bloquear horario
            </button>

            <button
              className="rounded-full bg-[linear-gradient(180deg,#7EA8C7_0%,#5D8EB5_100%)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-95"
              onClick={() => setNewAppointmentOpen(true)}
            >
              Nueva cita
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Paciente activo</p>
            <p className="mt-2 font-semibold text-slate-900">
              {selectedPatient.name}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Próxima cita</p>
            <p className="mt-2 font-semibold text-slate-900">
              {selectedPatient.nextSession}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Estado actual</p>
            <p className="mt-2 font-semibold text-slate-900">
              {selectedPatient.status}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={onGoToPatients}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Ver ficha
          </button>

          <button
            onClick={onGoToFollowUp}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Ir a seguimiento
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <div className="min-w-\[900px]">
            <div className="grid grid-cols-[120px_repeat(5,minmax(0,1fr))] border-b border-slate-200">
              <div className="p-3" />
              {weekDays.map((item) => (
                <div key={item.day} className="p-3 text-center">
                  <p className="text-sm text-slate-500">{item.day}</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    {item.date}
                  </p>
                </div>
              ))}
            </div>

            {timeSlots.map((time) => (
              <div
                key={time}
                className="grid grid-cols-[120px_repeat(5,minmax(0,1fr))] border-b border-slate-100"
              >
                <div className="p-3 text-sm font-medium text-slate-500">
                  {time}
                </div>

                {weekDays.map((dayItem) => {
                  const slot = getSlot(dayItem.day, time);

                  return (
                    <div key={`${dayItem.day}-${time}`} className="p-3">
                      {slot.type === "available" && (
                        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-3 py-4 text-center text-sm text-slate-400">
                          Disponible
                        </div>
                      )}

                      {slot.type === "blocked" && slot.data && (
                        <div className="rounded-2xl bg-slate-200 px-3 py-4 text-center text-sm font-medium text-slate-700">
                          Bloqueado
                        </div>
                      )}

                      {slot.type === "appointment" && slot.data && (
                        <div className="rounded-2xl bg-[#EEF4F8] px-3 py-4">
                          <p className="text-sm font-semibold text-slate-900">
                            {slot.data.patient}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            {slot.data.type}
                          </p>
                          <p className="mt-2 inline-flex rounded-full bg-white px-2 py-1 text-[11px] font-medium text-[#1E5A85]">
                            {slot.data.status}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <div className="rounded-[30px] border border-white/70 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
          <p className="text-sm text-slate-500">Leyenda</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Lectura rápida de agenda
          </h2>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-[#EEF4F8]" />
              <p className="text-sm text-slate-700">Cita registrada</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-slate-200" />
              <p className="text-sm text-slate-700">Horario bloqueado</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full border border-dashed border-slate-300 bg-slate-50" />
              <p className="text-sm text-slate-700">Horario disponible</p>
            </div>
          </div>
        </div>

        <div className="rounded-[30px] bg-[linear-gradient(180deg,#DCEAF4_0%,#EEF5F8_100%)] p-6 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
          <p className="text-sm text-slate-600">Visión de producción</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Agenda clínica conectada
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            Esta agenda será la base para trabajar con disponibilidad real,
            bloqueos, creación de eventos, filtro por paciente y conexión futura
            con Google Calendar y base de datos.
          </p>
        </div>
      </section>
    </div>
  );
}