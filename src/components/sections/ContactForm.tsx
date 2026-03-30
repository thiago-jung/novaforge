"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import dynamic from "next/dynamic";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";
import { submitContact } from "@/app/actions/contact";

const MotionDiv = dynamic(
  () => import("framer-motion").then((m) => m.motion.div),
  { ssr: false }
);

const schema = z.object({
  nome: z.string().min(2),
  empresa: z.string().min(1),
  email: z.string().email(),
  material: z.string().min(1),
  quantidade: z.coerce.number().int().positive(),
  prazo: z.string().min(1),
  arquivo: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;
type FormState = "idle" | "loading" | "success" | "error";

const t = {
  pt: {
    nome: "NOME COMPLETO", empresa: "EMPRESA / ORGANIZAÇÃO", email: "E-MAIL DE CONTATO",
    material: "MATERIAL / LIGA", quantidade: "QUANTIDADE (UNID.)", prazo: "PRAZO ESTIMADO",
    arquivo: "REFERÊNCIA DE ARQUIVO (URL OU NOME)", submit: "TRANSMITIR RFQ",
    loading: "TRANSMITINDO…", success_head: "TRANSMISSÃO CONFIRMADA",
    success_body: "RFQ registrada. Equipe de engenharia responde em até 48h UTC.",
    error_head: "FALHA NA TRANSMISSÃO", retry: "NOVA TENTATIVA",
    placeholder_prazo: "ex.: Q3-2027 / 30 dias / imediato",
    placeholder_material: "ex.: Inconel 718 / Ti-6Al-4V / Aço D2",
    placeholder_arquivo: "ex.: drawing_rev3.step / https://…",
  },
  en: {
    nome: "FULL NAME", empresa: "COMPANY / ORGANIZATION", email: "CONTACT E-MAIL",
    material: "MATERIAL / ALLOY", quantidade: "QUANTITY (UNITS)", prazo: "ESTIMATED DEADLINE",
    arquivo: "FILE REFERENCE (URL OR NAME)", submit: "TRANSMIT RFQ",
    loading: "TRANSMITTING…", success_head: "TRANSMISSION CONFIRMED",
    success_body: "RFQ logged. Engineering team responds within 48h UTC.",
    error_head: "TRANSMISSION FAILURE", retry: "RETRY",
    placeholder_prazo: "e.g.: Q3-2027 / 30 days / immediate",
    placeholder_material: "e.g.: Inconel 718 / Ti-6Al-4V / D2 Steel",
    placeholder_arquivo: "e.g.: drawing_rev3.step / https://…",
  },
} as const;

interface Props { locale: Locale }

const fieldClass = cn(
  "w-full bg-void border border-hull px-3 py-2",
  "font-mono text-sm text-primary placeholder:text-secondary",
  "focus:outline-none focus:border-cyan transition-colors duration-150"
);

const labelClass = "block font-mono text-[10px] text-cyan tracking-widest mb-1";
const errorClass = "mt-1 font-mono text-[10px] text-magma";

export function ContactForm({ locale }: Props) {
  const copy = t[locale as keyof typeof t] ?? t.pt;
  const [state, setState] = useState<FormState>("idle");
  const [serverError, setServerError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register, handleSubmit, reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormValues) {
    setState("loading");
    setServerError("");

    const fileName = fileInputRef.current?.files?.[0]?.name;
    const result = await submitContact({ ...data, arquivo: fileName ?? data.arquivo });

    if (result.status === "success") {
      setState("success");
      reset();
    } else {
      setServerError(result.message);
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <MotionDiv
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-cyan bg-void p-8 flex flex-col gap-4"
      >
        <span className="sys-tag text-cyan">SYS // ACK</span>
        <p className="font-display text-3xl text-cyan leading-tight">{copy.success_head}</p>
        <p className="font-mono text-sm text-secondary max-w-md">{copy.success_body}</p>
      </MotionDiv>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label={copy.nome} error={errors.nome?.message}>
          <input {...register("nome")} className={fieldClass} autoComplete="name" />
        </Field>
        <Field label={copy.empresa} error={errors.empresa?.message}>
          <input {...register("empresa")} className={fieldClass} autoComplete="organization" />
        </Field>
      </div>

      <Field label={copy.email} error={errors.email?.message}>
        <input {...register("email")} type="email" className={fieldClass} autoComplete="email" />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label={copy.material} error={errors.material?.message}>
          <input {...register("material")} className={fieldClass} placeholder={copy.placeholder_material} />
        </Field>
        <Field label={copy.quantidade} error={errors.quantidade?.message}>
          <input {...register("quantidade")} type="number" min={1} className={fieldClass} />
        </Field>
      </div>

      <Field label={copy.prazo} error={errors.prazo?.message}>
        <input {...register("prazo")} className={fieldClass} placeholder={copy.placeholder_prazo} />
      </Field>

      <Field label={copy.arquivo} error={undefined}>
        <input
          ref={fileInputRef}
          type="file"
          accept=".step,.stp,.iges,.igs,.stl,.pdf,.dxf,.dwg"
          className={cn(fieldClass, "file:mr-3 file:border-0 file:bg-hull file:text-cyan file:font-mono file:text-xs file:px-2 file:py-1 cursor-pointer")}
        />
        <input {...register("arquivo")} type="hidden" />
      </Field>

      {state === "error" && (
        <MotionDiv
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="border border-magma bg-void px-4 py-3 flex items-center justify-between"
        >
          <span className="font-mono text-xs text-magma">{copy.error_head} — {serverError}</span>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="font-mono text-xs text-cyan underline ml-4"
          >
            {copy.retry}
          </button>
        </MotionDiv>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className={cn(
          "mt-2 w-full border border-cyan bg-void px-6 py-3",
          "font-mono text-sm text-cyan tracking-widest uppercase",
          "hover:bg-cyan hover:text-void transition-colors duration-150",
          "disabled:opacity-40 disabled:cursor-not-allowed"
        )}
      >
        {state === "loading" ? copy.loading : copy.submit}
      </button>
    </form>
  );
}

function Field({
  label, error, children,
}: {
  label: string; error: string | undefined; children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
      {error && <p className={errorClass}>⚠ {error}</p>}
    </div>
  );
}
