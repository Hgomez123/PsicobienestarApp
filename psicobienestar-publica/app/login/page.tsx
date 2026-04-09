"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

const DEMO_EMAIL = "prueba@psicobienestar.com";
const DEMO_PASSWORD = "123456";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  useEffect(() => {
    const rememberedEmail = localStorage.getItem("psicobienestar_remembered_email");
    const sessionAuth = sessionStorage.getItem("psicobienestar_auth");

    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRemember(true);
    }

    if (sessionAuth === "true") {
      router.replace("/portal");
    }
  }, [router]);

  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  const emailIsEmpty = emailTouched && !cleanEmail;
  const emailIsInvalid =
    emailTouched &&
    !!cleanEmail &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

  const passwordIsEmpty = passwordTouched && !cleanPassword;
  const passwordIsShort = passwordTouched && !!cleanPassword && cleanPassword.length < 6;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setEmailTouched(true);
    setPasswordTouched(true);
    setError("");

    if (!cleanEmail || !cleanPassword) {
      setError("Ingresa tu correo y contraseña.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Ingresa un correo válido.");
      return;
    }

    if (cleanPassword.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (cleanEmail !== DEMO_EMAIL || cleanPassword !== DEMO_PASSWORD) {
      setError("Credenciales incorrectas. Prueba con el acceso demo.");
      return;
    }

    setLoading(true);

    if (remember) {
      localStorage.setItem("psicobienestar_remembered_email", cleanEmail);
    } else {
      localStorage.removeItem("psicobienestar_remembered_email");
    }

    sessionStorage.setItem("psicobienestar_auth", "true");
    sessionStorage.setItem(
      "psicobienestar_user",
      JSON.stringify({
        name: "María Fernanda",
        email: cleanEmail,
      })
    );

    setTimeout(() => {
      router.push("/portal");
    }, 500);
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#F7FAFC_0%,#EEF4F8_100%)] text-slate-800">
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <section className="animate-fade-left hidden rounded-[36px] bg-[#1E3550] p-10 text-white shadow-[0_25px_80px_rgba(15,23,42,0.18)] lg:block">
          <div className="mt-4">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm transition duration-300 hover:bg-white/15">
              Acceso privado
            </span>

            <h1 className="mt-6 max-w-xl text-5xl font-semibold leading-tight tracking-tight text-white">
              Bienvenido a tu espacio personal de acompañamiento
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-200">
              Aquí podrás revisar recomendaciones, recursos, seguimiento y
              mensajes importantes compartidos para tu proceso.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="glass-card rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-300">Privacidad</p>
                <p className="mt-2 font-semibold text-white">
                  Espacio seguro y confidencial
                </p>
              </div>

              <div className="glass-card rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-300">Acompañamiento</p>
                <p className="mt-2 font-semibold text-white">
                  Recursos y seguimiento personalizado
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-200">
              <p className="font-semibold text-white">Acceso demo</p>
              <p className="mt-2">Correo: paciente@psicobienestar.com</p>
              <p>Contraseña: 123456</p>
            </div>
          </div>
        </section>

        <section className="animate-fade-up mx-auto w-full max-w-xl">
          <div className="rounded-[36px] border border-white/70 bg-white p-8 shadow-[0_20px_70px_rgba(15,23,42,0.08)] transition duration-500 hover:shadow-[0_25px_90px_rgba(15,23,42,0.10)] sm:p-10">
            <div className="mt-2">
              <p className="text-sm text-slate-500">Portal del paciente</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Inicia sesión
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
                Ingresa para consultar tu espacio personal, revisar recursos y
                dar seguimiento a tu proceso.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                  className={`w-full rounded-2xl px-5 py-4 text-base text-slate-700 outline-none transition duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                    emailIsEmpty || emailIsInvalid
                      ? "border border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-100"
                      : "border border-slate-200 bg-slate-50 focus:border-[#6F98BE] focus:ring-[#6F98BE]/15"
                  }`}
                />
                {emailIsEmpty ? (
                  <p className="mt-2 text-sm text-red-600">El correo es obligatorio.</p>
                ) : null}
                {emailIsInvalid ? (
                  <p className="mt-2 text-sm text-red-600">Ingresa un correo válido.</p>
                ) : null}
              </div>

              <div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => setPasswordTouched(true)}
                    className={`w-full rounded-2xl px-5 py-4 pr-14 text-base text-slate-700 outline-none transition duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                      passwordIsEmpty || passwordIsShort
                        ? "border border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-100"
                        : "border border-slate-200 bg-slate-50 focus:border-[#6F98BE] focus:ring-[#6F98BE]/15"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#1E5A85] transition hover:text-[#6F98BE]"
                  >
                    {showPassword ? "Ocultar" : "Ver"}
                  </button>
                </div>

                {passwordIsEmpty ? (
                  <p className="mt-2 text-sm text-red-600">La contraseña es obligatoria.</p>
                ) : null}
                {passwordIsShort ? (
                  <p className="mt-2 text-sm text-red-600">
                    La contraseña debe tener al menos 6 caracteres.
                  </p>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-4 pt-1 text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  Recordar mi correo
                </label>

                <a
                  href="#"
                  className="font-medium text-[#1E5A85] transition hover:text-[#6F98BE] hover:underline"
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              {error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-2xl bg-[#6F98BE] py-4 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#1E5A85] hover:shadow-[0_12px_30px_rgba(30,90,133,0.22)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Ingresando..." : "Ingresar"}
              </button>
            </form>

            <div className="mt-8 rounded-2xl bg-[#F4F7FA] p-4 text-sm leading-7 text-slate-600 transition duration-300 hover:bg-[#EEF4F8]">
              Este acceso es únicamente para pacientes con credenciales
              habilitadas por Psicobienestar.
            </div>

            <div className="mt-6 text-sm text-slate-600">
              ¿Aún no tienes acceso?{" "}
              <Link
                href="/"
                className="font-medium text-[#1E5A85] transition hover:text-[#6F98BE] hover:underline"
              >
                Volver al sitio principal
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}