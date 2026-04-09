"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DoctorSidebar from "@/components/doctor/DoctorSidebar";
import DoctorHeader from "@/components/doctor/DoctorHeader";
import DoctorDashboard from "@/components/doctor/DoctorDashboard";
import DoctorSchedule from "@/components/doctor/DoctorSchedule";
import DoctorPatients from "@/components/doctor/DoctorPatients";
import DoctorFollowUp from "@/components/doctor/DoctorFollowUp";
import DoctorRecommendations from "@/components/doctor/DoctorRecommendations";
import DoctorResources from "@/components/doctor/DoctorResources";
import DoctorPatientSwitcher from "@/components/doctor/DoctorPatientSwitcher";
import { DoctorPortalProvider } from "@/components/doctor/DoctorPortalContext";

const navItems = [
  "Dashboard",
  "Agenda",
  "Pacientes",
  "Recomendaciones",
  "Recursos",
  "Seguimiento",
] as const;

type DoctorSection = (typeof navItems)[number];

function DoctorPageContent() {
  const [activeSection, setActiveSection] = useState<DoctorSection>("Dashboard");

  const showPatientSwitcher =
    activeSection === "Dashboard" || activeSection === "Agenda";

  return (
    <div className="min-h-screen bg-[#F7FAFC] text-slate-800">
      <div className="flex min-h-screen">
        <DoctorSidebar
          navItems={[...navItems]}
          activeSection={activeSection}
          onSelectSection={(section) => setActiveSection(section as DoctorSection)}
        />

        <main className="flex-1 px-4 py-5 sm:px-5 md:px-6 lg:px-8 lg:py-8">
          <DoctorHeader activeSection={activeSection} />

          {showPatientSwitcher && (
            <DoctorPatientSwitcher
              onGoToPatients={() => setActiveSection("Pacientes")}
              onGoToFollowUp={() => setActiveSection("Seguimiento")}
              onGoToSchedule={() => setActiveSection("Agenda")}
            />
          )}

          <div className="mt-8">
            {activeSection === "Dashboard" && (
              <DoctorDashboard
                onGoToSchedule={() => setActiveSection("Agenda")}
                onGoToFollowUp={() => setActiveSection("Seguimiento")}
                onGoToPatients={() => setActiveSection("Pacientes")}
              />
            )}

            {activeSection === "Agenda" && (
              <DoctorSchedule
                onGoToPatients={() => setActiveSection("Pacientes")}
                onGoToFollowUp={() => setActiveSection("Seguimiento")}
              />
            )}

            {activeSection === "Pacientes" && <DoctorPatients />}
            {activeSection === "Recomendaciones" && <DoctorRecommendations />}
            {activeSection === "Recursos" && <DoctorResources />}
            {activeSection === "Seguimiento" && <DoctorFollowUp />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DoctorPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const doctorAuth = sessionStorage.getItem("psicobienestar_doctor_auth");

    if (doctorAuth !== "true") {
      router.replace("/doctor-login");
      return;
    }

    setAuthorized(true);
  }, [router]);

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7FAFC] text-slate-700">
        Cargando portal profesional...
      </main>
    );
  }

  return (
    <DoctorPortalProvider>
      <DoctorPageContent />
    </DoctorPortalProvider>
  );
}