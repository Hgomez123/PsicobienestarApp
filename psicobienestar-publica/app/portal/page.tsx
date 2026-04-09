
"use client";
import PortalSupportSection from "@/components/portal/PortalSupportSection";
import PortalQuickStats from "@/components/portal/PortalQuickStats";
import PortalSidebar from "@/components/portal/PortalSidebar";
import Modal from "@/components/ui/Modal";
import SimpleModal from "@/components/ui/SimpleModal";
import SecondaryButton from "@/components/ui/SecondaryButton";
import type { UserData, NavItem, SupportCard } from "@/types/portal";
import Card from "@/components/ui/Card";
import PortalAppointmentsSection from "@/components/portal/PortalAppointmentsSection";
import Tag from "@/components/ui/Tag";
import PortalResourcesSection from "@/components/portal/PortalResourcesSection";
import PortalProcessSection from "@/components/portal/PortalProcessSection";
import PortalSessionPanel from "@/components/portal/PortalSessionPanel";
import PortalHeader from "@/components/portal/PortalHeader";

import PrimaryButton from "@/components/ui/PrimaryButton";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  navItems,
  quickStats,
  recommendations,
  resources,
  appointments,
  checkinOptions,
  supportCards,
  availableDates,
} from "@/data/portalData";
import PortalRecommendationsSection from "@/components/portal/PortalRecommendationsSection";
import PortalResourcesPageSection from "@/components/portal/PortalResourcesPageSection";
import PortalProcessPageSection from "@/components/portal/PortalProcessPageSection";
import PortalWelcomeCard from "@/components/portal/PortalWelcomeCard";
import PortalMobileMenu from "@/components/portal/PortalMobileMenu";






 



export default function PortalPacientePage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);

  const [selectedCheckin, setSelectedCheckin] = useState("");
  const [checkinSent, setCheckinSent] = useState(false);

  const [activeSection, setActiveSection] = useState<NavItem>("Inicio");
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const [activeSupportCard, setActiveSupportCard] =
    useState<SupportCard>("mensaje");

  const [goals, setGoals] = useState([
    { id: 1, text: "Identificar detonantes de ansiedad", done: true },
    { id: 2, text: "Fortalecer rutinas de autocuidado", done: false },
    { id: 3, text: "Mejorar diálogo interno", done: false },
  ]);

  
  const [showTaskDetails, setShowTaskDetails] = useState(false);

  const [sessionDetailsOpen, setSessionDetailsOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(availableDates[0].label);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const sessionAuth = sessionStorage.getItem("psicobienestar_auth");
    const rawUser = sessionStorage.getItem("psicobienestar_user");

    if (sessionAuth !== "true") {
      router.replace("/login");
      return;
    }

    if (rawUser) {
      setUser(JSON.parse(rawUser));
    }

    setAuthorized(true);
  }, [router]);

  function handleLogout() {
    sessionStorage.removeItem("psicobienestar_auth");
    sessionStorage.removeItem("psicobienestar_user");
    router.push("/login");
  }

  function handleSendCheckin() {
    if (!selectedCheckin) return;
    setCheckinSent(true);
  }

  function toggleGoal(id: number) {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id ? { ...goal, done: !goal.done } : goal
      )
    );
  }

  const completedGoals = goals.filter((goal) => goal.done).length;
  const progressPercent = Math.round((completedGoals / goals.length) * 100);

  const sectionDescription = useMemo(() => {
    switch (activeSection) {
      case "Inicio":
        return "Aquí encontrarás recomendaciones, recursos y seguimiento pensado para acompañarte con más claridad entre sesiones.";
      case "Mis recomendaciones":
        return "Revisa indicaciones, mensajes y sugerencias compartidas para tu proceso actual.";
      case "Mis recursos":
        return "Consulta el material asignado para acompañar tu bienestar emocional entre sesiones.";
      case "Mi proceso":
        return "Visualiza objetivos, tareas activas y notas relevantes de tu seguimiento.";
      case "Mis citas":
        return "Consulta tus sesiones programadas y los detalles de cada encuentro.";
      case "Configuración":
        return "Administra tus preferencias generales de acceso y visualización.";
      default:
        return "";
    }
  }, [activeSection]);

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7FAFC] text-slate-700">
        Cargando portal...
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7FAFC] text-slate-800">
      <Modal
        open={logoutModalOpen}
        title="¿Seguro que deseas cerrar sesión?"
        description="Si cierras sesión, tendrás que volver a ingresar tu contraseña para entrar nuevamente al portal."
        onCancel={() => setLogoutModalOpen(false)}
        onConfirm={handleLogout}
      />

      <SimpleModal
        open={sessionDetailsOpen}
        title="Detalles de tu próxima sesión"
        onClose={() => setSessionDetailsOpen(false)}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Fecha y hora</p>
            <p className="mt-2 font-semibold text-slate-900">
              Viernes 12 de abril · 4:00 PM
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Modalidad</p>
            <p className="mt-2 font-semibold text-slate-900">Virtual</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Duración estimada</p>
            <p className="mt-2 font-semibold text-slate-900">50 minutos</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Estado</p>
            <p className="mt-2 font-semibold text-slate-900">Confirmada</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-[#EEF4F8] p-4">
          <p className="text-sm text-slate-500">Acceso</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            El enlace de la sesión estará disponible 15 minutos antes del
            inicio.
          </p>
        </div>
      </SimpleModal>

      <SimpleModal
        open={rescheduleOpen}
        title="Solicitar cambio de cita"
        onClose={() => setRescheduleOpen(false)}
      >
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm text-slate-500">Calendario disponible</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {availableDates.map((date) => {
                const active = selectedDate === date.label;
                return (
                  <button
                    key={date.label}
                    onClick={() => {
                      setSelectedDate(date.label);
                      setSelectedSlot("");
                      setBookingSuccess(false);
                    }}
                    className={`rounded-2xl border p-4 text-left transition duration-300 ${
                      active
                        ? "border-[#6F98BE] bg-[#EEF4F8]"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-sm text-slate-500">{date.month}</p>
                    <p className="mt-1 text-2xl font-semibold text-slate-900">
                      {date.day}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{date.label}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-500">Horarios disponibles</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {availableDates
                .find((date) => date.label === selectedDate)
                ?.slots.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      onClick={() => {
                        setSelectedSlot(slot);
                        setBookingSuccess(false);
                      }}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                        active
                          ? "bg-[#6F98BE] text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Selección actual</p>
              <p className="mt-2 text-sm text-slate-700">
                {selectedDate}{" "}
                {selectedSlot
                  ? `· ${selectedSlot}`
                  : "· Sin horario seleccionado"}
              </p>
            </div>

            {bookingSuccess ? (
              <div className="mt-4 rounded-2xl bg-[#EEF4F8] p-4 text-sm text-slate-700">
                Tu solicitud de cambio fue enviada correctamente.
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-3">
              <PrimaryButton
                onClick={() => {
                  if (!selectedSlot) return;
                  setBookingSuccess(true);
                }}
              >
                Confirmar solicitud
              </PrimaryButton>

              <SecondaryButton onClick={() => setRescheduleOpen(false)}>
                Cancelar
              </SecondaryButton>
            </div>
          </div>
        </div>
      </SimpleModal>
                          <PortalMobileMenu
          open={mobileMenuOpen}
          user={user}
          navItems={navItems}
          activeSection={activeSection}
          onClose={() => setMobileMenuOpen(false)}
          onSelectSection={setActiveSection}
          onOpenLogoutModal={() => setLogoutModalOpen(true)}
/>
<PortalMobileMenu
  open={mobileMenuOpen}
  user={user}
  navItems={navItems}
  activeSection={activeSection}
  onClose={() => setMobileMenuOpen(false)}
  onSelectSection={setActiveSection}
  onOpenLogoutModal={() => setLogoutModalOpen(true)}
/>
      <div className="flex min-h-screen">
                    <PortalSidebar
                    
                user={user}
                navItems={navItems}
                activeSection={activeSection}
                onSelectSection={setActiveSection}
/>

       <main className="flex-1">
  <PortalHeader
    user={user}
    activeSection={activeSection}
    onOpenSessionDetails={() => setSessionDetailsOpen(true)}
    onOpenLogoutModal={() => setLogoutModalOpen(true)}
    onOpenMobileMenu={() => setMobileMenuOpen(true)}
  />

  <div className="mt-4 sm:mt-6">
    <PortalWelcomeCard user={user} />
  </div>
          <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-5 md:px-6 lg:px-8 lg:py-8">
            <section className="mb-8">
              <p className="max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
                {sectionDescription}
              </p>
            </section>

            {activeSection === "Inicio" && (
  <>
    <PortalQuickStats items={quickStats} />

    <section className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <PortalSupportSection
        activeSupportCard={activeSupportCard}
        setActiveSupportCard={setActiveSupportCard}
        supportCards={supportCards}
        recommendations={recommendations}
      />

      <PortalSessionPanel
        checkinOptions={checkinOptions}
        selectedCheckin={selectedCheckin}
        checkinSent={checkinSent}
        onSelectCheckin={(option) => {
          setSelectedCheckin(option);
          setCheckinSent(false);
        }}
        onSendCheckin={handleSendCheckin}
        onOpenSessionDetails={() => setSessionDetailsOpen(true)}
        onOpenReschedule={() => {
          setRescheduleOpen(true);
          setBookingSuccess(false);
        }}
      />
    </section>

    <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_1fr]">
      <PortalResourcesSection resources={resources} />

      <PortalProcessSection
        progressPercent={progressPercent}
        goals={goals}
        showTaskDetails={showTaskDetails}
        onToggleGoal={toggleGoal}
        onToggleTaskDetails={() => setShowTaskDetails((prev) => !prev)}
      />
    </section>
  </>
)}

{activeSection === "Mis recomendaciones" && (
  <PortalRecommendationsSection recommendations={recommendations} />
)}

{activeSection === "Mis recomendaciones" && (
  <section className="grid gap-6 md:grid-cols-2">
    ...
  </section>
)}

            {activeSection === "Mis recomendaciones" && (
              <section className="grid gap-6 md:grid-cols-2">
                {recommendations.map((item) => (
                  <Card key={item.title}>
                    <div className="p-6">
                      <Tag>Recomendación</Tag>
                      <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                        {item.title}
                      </h2>
                      <p className="mt-4 text-sm leading-7 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </Card>
                ))}

                <Card>
                  <div className="p-6">
                    <Tag>Próximo enfoque</Tag>
                    <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                      Observación emocional diaria
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      Durante esta semana, intenta notar cuándo cambia tu
                      energía, qué lo provoca y cómo reacciona tu cuerpo.
                    </p>
                  </div>
                </Card>
              </section>
            )}

                        {activeSection === "Mis recursos" && (
                <PortalResourcesPageSection resources={resources} />
              )}
                      {activeSection === "Mi proceso" && (
            <PortalProcessPageSection
              goals={goals}
              showTaskDetails={showTaskDetails}
              onToggleGoal={toggleGoal}
              onToggleTaskDetails={() => setShowTaskDetails((prev) => !prev)}
            />
          )}
            
            {activeSection === "Mis citas" && (
              <PortalAppointmentsSection
                appointments={appointments}
                onOpenSessionDetails={() => setSessionDetailsOpen(true)}
                onOpenReschedule={() => {
                  setRescheduleOpen(true);
                  setBookingSuccess(false);
                }}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}