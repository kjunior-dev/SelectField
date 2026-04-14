"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field } from "@/componente/organismo/Field";
import { SectionCard } from "@/componente/organismo/SectionCard";
import { SelectField } from "@/componente/organismo/SelectField";
import {
  formularioSchema,
  type FormularioValues,
} from "@/lib/formulario-schema";

const disponibilidadeOptions = [
  { label: "Manha", value: "manha" },
  { label: "Tarde", value: "tarde" },
  { label: "Noite", value: "noite" },
];

const initialValues: FormularioValues = {
  disponibilidadeHorario: "",
  numeroDocumento: "",
  nomeCompleto: "",
};

export default function Home() {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormularioValues>({
    resolver: zodResolver(formularioSchema),
    defaultValues: initialValues,
  });

  function onSubmit(data: FormularioValues) {
    console.log("Formulario valido:", data);
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f6f8fc_0%,#eef3fb_100%)] px-4 py-10 text-slate-900">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <section className="rounded-[28px] bg-[#16324f] px-6 py-8 text-white shadow-[0_20px_60px_rgba(22,50,79,0.18)] md:px-8">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200">
            Projeto Next.js pronto
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
            Formulario simples com componentes organizados por responsabilidade.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">
            A base do app ja esta criada com Next.js, TypeScript e Tailwind. Agora voce
            pode evoluir esse formulario com mais campos sem baguncar o codigo.
          </p>
        </section>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <SectionCard
            title="Dados principais"
            subtitle="Exemplo de estrutura simples para inputs e select."
          >
            <Field
              htmlFor="nomeCompleto"
              label="Nome completo"
              required
              error={errors.nomeCompleto?.message}
            >
              <input
                id="nomeCompleto"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
                placeholder="Digite o nome"
                {...register("nomeCompleto")}
              />
            </Field>

            <Field
              htmlFor="numeroDocumento"
              label="Numero do documento"
              required
              error={errors.numeroDocumento?.message}
            >
              <input
                id="numeroDocumento"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
                placeholder="Digite o numero"
                {...register("numeroDocumento")}
              />
            </Field>

            <Controller
              name="disponibilidadeHorario"
              control={control}
              render={({ field }) => (
                <SelectField
                  id="disponibilidadeHorario"
                  label="Disponibilidade de horario"
                  value={field.value}
                  onChange={field.onChange}
                  options={disponibilidadeOptions}
                  placeholder="Selecione um horario"
                  error={errors.disponibilidadeHorario?.message}
                />
              )}
            />
          </SectionCard>

          <div className="flex flex-col gap-4 rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
            <button
              type="submit"
              className="w-full rounded-2xl bg-[#16324f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20456b] md:w-fit"
            >
              Salvar formulario
            </button>

            {isSubmitSuccessful ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                Formulario validado com sucesso. O projeto esta pronto para voce continuar.
              </div>
            ) : null}
          </div>
        </form>
      </div>
    </main>
  );
}
