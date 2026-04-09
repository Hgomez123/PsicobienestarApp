"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DoctorLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("doctora@psicobienestar.com");
  const [password, setPassword] = useState("Doctora123");
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      email === "doctora@psicobienestar.com" &&
      password === "Doctora123"
    ) {
      sessionStorage.setItem("psicobienestar_doctor_auth", "true");
      sessionStorage.setItem(
        "psicobienestar_doctor_user",
        JSON.stringify({
          name: "Dra. Valeria Morales",
          email: "doctora@psicobienestar.com",
          role: "doctor",
        })
      );

      router.push("/doctor");
      return;
    }

    setError("Credenciales incorrectas.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7FAFC] px-4 py-10 text-slate-800">
      <div className="w-full max-w-md rounded-\[32px] border border-white/70 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
        <div className="text-center">
          <p className="text-sm font-medium tracking-[0.18em] text-[#1E5A85]">
            PSICOBIENESTAR
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Acceso doctora
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Ingresa al portal profesional para gestionar pacientes, agenda y
            seguimiento.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="text-sm text-slate-500">Correo profesional</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-slate-500">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />
          </div>

          {error ? (
            <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-full bg-[linear-gradient(180deg,#7EA8C7_0%,#5D8EB5_100%)] px-5 py-3 text-sm font-medium text-white transition hover:opacity-95"
          >
            Entrar al portal doctora
          </button>
        </form>

        <button
          type="button"
          onClick={() => router.push("/login")}
          className="mt-4 w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Ir al acceso paciente
        </button>
      </div>
    </main>
  );
}