import { z } from "zod";

export const formularioSchema = z.object({
  nomeCompleto: z.string().trim().min(1, "Informe o nome completo."),
  numeroDocumento: z.string().trim().min(1, "Informe o numero do documento."),
  disponibilidadeHorario: z.string().trim().min(1, "Escolha um horario."),
});

export type FormularioValues = z.infer<typeof formularioSchema>;
