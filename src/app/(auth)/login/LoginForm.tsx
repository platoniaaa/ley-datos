"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginAction, type LoginState } from "./actions";
import { Button, Input, Label } from "@/components/ui";

const initial: LoginState = {};

export function LoginForm() {
  const router = useRouter();
  const [state, action, pending] = useActionState(loginAction, initial);

  useEffect(() => {
    if (state.ok) router.push("/dashboard");
  }, [state.ok, router]);

  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="email">Correo electrónico</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required placeholder="tu@empresa.cl" />
      </div>
      <div>
        <Label htmlFor="password">Contraseña</Label>
        <Input id="password" name="password" type="password" autoComplete="current-password" required placeholder="••••••••" />
      </div>

      {state.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      )}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Ingresando…" : "Ingresar"}
      </Button>

      <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-500">
        <span className="font-semibold text-slate-600">Maqueta de demostración.</span> No hay
        autenticación real: ingresa cualquier correo y contraseña (por ejemplo{" "}
        <span className="font-mono">consultor@procesos360.cl</span> /{" "}
        <span className="font-mono">Demo1234</span>) para recorrer la plataforma.
      </p>
    </form>
  );
}
