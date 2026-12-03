"use client";

import { ArrowLeft, Loader2, LockKeyhole, LogIn, ShieldCheck } from "lucide-react";
import PasswordField from "../components/password-field";
import {
	authErrorClass,
	authInputClass,
	authLabelClass,
	authPrimaryButton,
} from "../models/auth-styles";
import { useLogin } from "../viewmodels/use-login";

export default function LoginView() {
	const login = useLogin();
	const isChange = login.step === "change-password";

	return (
		<main className="grid min-h-svh bg-background lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
			<section
				aria-hidden="true"
				className="relative hidden overflow-hidden bg-gradient-to-br from-[#1768b5] via-[#1384ad] to-[#12a79d] lg:flex lg:flex-col lg:justify-between lg:p-12"
			>
				<div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-white/10 blur-2xl" />
				<div className="pointer-events-none absolute -bottom-32 -left-20 size-[28rem] rounded-full bg-[#D5FF66]/15 blur-3xl" />
				<img
					src="/assets/logo.png"
					alt=""
					className="pointer-events-none absolute -bottom-16 -right-16 size-[26rem] object-contain opacity-15"
				/>
				<div className="relative flex items-center gap-3">
					<img src="/assets/logo.png" alt="" className="size-12 rounded-2xl bg-white/90 object-contain p-1.5" />
					<span className="text-xl font-bold tracking-tight text-white">Alsa Medic</span>
				</div>
				<div className="relative max-w-md">
					<p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5FF66]">
						Soluciones médicas confiables
					</p>
					<h2 className="mt-3 text-4xl font-bold leading-tight text-white">
						Ventas, cobros y finanzas en un solo lugar.
					</h2>
					<p className="mt-4 text-sm leading-6 text-white/80">
						Acceso exclusivo para la administración de Alsa Medic.
					</p>
				</div>
				<p className="relative text-xs text-white/60">© {new Date().getFullYear()} Alsa Medic</p>
			</section>

			<section className="flex items-center justify-center px-5 py-10 sm:px-10">
				<div className="w-full max-w-sm">
					<div className="mb-8 flex items-center gap-3 lg:hidden">
						<img src="/assets/logo.png" alt="" className="size-11 object-contain" />
						<div>
							<p className="text-lg font-bold leading-tight text-foreground">Alsa Medic</p>
							<p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#12a79d]">
								Soluciones médicas confiables
							</p>
						</div>
					</div>

					<div className="mb-6">
						<span className="inline-flex size-10 items-center justify-center rounded-xl bg-muted text-foreground">
							{isChange ? (
								<ShieldCheck aria-hidden="true" className="size-5" />
							) : (
								<LockKeyhole aria-hidden="true" className="size-5" />
							)}
						</span>
						<h1 className="mt-4 text-2xl font-bold text-foreground">
							{isChange ? "Crea tu contraseña" : "Inicia sesión"}
						</h1>
						<p className="mt-1.5 text-sm text-muted-foreground">
							{isChange
								? "Estás usando una contraseña temporal. Elige una nueva para continuar."
								: "Entra con tu cuenta de administrador."}
						</p>
					</div>

					{login.message && (
						<p
							role="alert"
							className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300"
						>
							{login.message}
						</p>
					)}

					{isChange ? (
						<form onSubmit={login.submitChange} noValidate className="space-y-4">
							<PasswordField
								id="new-password"
								label="Contraseña nueva"
								value={login.change.password}
								error={login.changeErrors.password}
								autoComplete="new-password"
								onChange={(password) => login.updateChange({ password })}
							/>
							<PasswordField
								id="confirm-password"
								label="Repite la contraseña"
								value={login.change.confirmation}
								error={login.changeErrors.confirmation}
								autoComplete="new-password"
								onChange={(confirmation) => login.updateChange({ confirmation })}
							/>
							<p className="text-xs text-muted-foreground">
								Al menos 8 caracteres, con letras y números.
							</p>
							<button type="submit" disabled={login.isBusy} className={authPrimaryButton}>
								{login.isBusy && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
								Guardar y entrar
							</button>
							<button
								type="button"
								onClick={login.backToLogin}
								className="inline-flex w-full items-center justify-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
							>
								<ArrowLeft aria-hidden="true" className="size-3.5" />
								Volver
							</button>
						</form>
					) : (
						<form onSubmit={login.submitLogin} noValidate className="space-y-4">
							<div className="space-y-1.5">
								<label htmlFor="login-email" className={authLabelClass}>
									Correo
								</label>
								<input
									id="login-email"
									type="email"
									inputMode="email"
									autoComplete="username"
									placeholder="nombre@alsamedic.com"
									value={login.form.email}
									aria-invalid={Boolean(login.errors.email)}
									aria-describedby={login.errors.email ? "login-email-error" : undefined}
									onChange={(event) => login.updateForm({ email: event.target.value })}
									className={authInputClass}
								/>
								{login.errors.email && (
									<p id="login-email-error" className={authErrorClass}>
										{login.errors.email}
									</p>
								)}
							</div>
							<PasswordField
								id="login-password"
								label="Contraseña"
								value={login.form.password}
								error={login.errors.password}
								autoComplete="current-password"
								onChange={(password) => login.updateForm({ password })}
							/>
							<button
								type="submit"
								disabled={login.isBusy || login.lockSeconds > 0}
								className={authPrimaryButton}
							>
								{login.isBusy ? (
									<Loader2 aria-hidden="true" className="size-4 animate-spin" />
								) : (
									login.lockSeconds === 0 && <LogIn aria-hidden="true" className="size-4" />
								)}
								{login.lockSeconds > 0 ? `Espera ${login.lockSeconds} s` : "Entrar"}
							</button>
						</form>
					)}

					<p className="mt-8 text-center text-[11px] text-muted-foreground">
						¿Olvidaste tu contraseña? Pide al otro administrador que te ayude.
					</p>
				</div>
			</section>
		</main>
	);
}
