// src/types/prospectFormSchema.ts

import { z } from 'zod';

export const prospectSchema = z.object({
  oferta: z.string({ required_error: "La oferta es obligatoria." })
    .min(1, "La oferta es obligatoria."),

  nombreCompleto: z.string({ required_error: "El nombre completo es obligatorio." })
    .min(3, "El nombre debe tener al menos 3 caracteres."),

  canalDifusion: z.string({ required_error: "El canal de difusión es obligatorio." })
    .min(1, "El canal de difusión es obligatorio."),

  numeroCedula: z.string().optional(), // No es obligatorio

  ciudad: z.string().optional(), // No es obligatorio

  numeroCelular: z.string({ required_error: "El número de celular es obligatorio." })
    .min(10, "El número de celular debe tener 10 dígitos.")
    .max(12, "El número de celular debe tener 10 dígitos.")
    .regex(/^[0-9]+$/, "Solo se admiten números."),

  curso: z.string({ required_error: "Debe seleccionar un curso." })
    .min(1, "Debe seleccionar un curso."),

  nombreAsesora: z.string({ required_error: "Debe seleccionar una asesora." })
    .min(1, "Debe seleccionar una asesora."),
});

// Inferir el tipo de TypeScript directamente desde el esquema de Zod
export type ProspectFormData = z.infer<typeof prospectSchema>;