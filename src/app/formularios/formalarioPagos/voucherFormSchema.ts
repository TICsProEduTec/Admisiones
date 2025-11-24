import { z } from 'zod';

// Helper para validar archivos de manera simple
const requiredFileSchema = z.any()
  .refine(files => files?.length > 0, 'El archivo es requerido.');

export const voucherSchema = z.object({
    // Sección 2
    institucion: z.string({ required_error: "Debe seleccionar una institución." }).min(1, "Debe seleccionar una institución."),
    periodo: z.string().optional(), // Es opcional al inicio
    curso: z.string({ required_error: "Debe seleccionar un curso." }).min(1, "Debe seleccionar un curso."),
    estudiante: z.string({ required_error: "Debe seleccionar un estudiante." }).min(1, "Debe seleccionar un estudiante."),

    // Sección 3
    tipoPago: z.string({ required_error: "Debe seleccionar el tipo de pago." }).min(1, "Debe seleccionar el tipo de pago."),
    numeroComprobante: z.string({ required_error: "El número de comprobante es obligatorio." }).min(1, "El número de comprobante es obligatorio."),
    valor: z.string({ required_error: "El valor es obligatorio." })
        .regex(/^\d+(\.\d{1,2})?$/, "Ingrese un valor numérico válido (ej: 150.50)."),
    comprobanteArchivo: requiredFileSchema,
    observaciones: z.string().optional(),
    descuento:z.string().optional(),

    asesor: z.string({required_error: "Debe seleccionar un nombre de asesor." }).min(1, "Debe seleccionar un nombre de asesor."),
    fechaComprobante: z.string({ required_error: "La fecha es obligatoria." }).min(1, "La fecha es obligatoria."),

    // Sección 4
    numeroFactura: z.string().optional(),
    tipoCuentaBanco: z.string().optional(),
    cuentaEspecifica: z.string().optional(),
}).superRefine((data, ctx) => {
  // Lógica de validación condicional
  if (data.institucion === "Colegio PCEI Rafael Galeth" && !data.periodo) {
    ctx.addIssue({
      code: "custom",
      path: ["periodo"],
      message: "El periodo es obligatorio para esta institución.",
    });
  }
  if (data.tipoCuentaBanco && !data.cuentaEspecifica) {
    ctx.addIssue({
      code: "custom",
      path: ["cuentaEspecifica"],
      message: "Debe seleccionar un tipo de cuenta específico.",
    });
  }
});

export type VoucherFormData = z.infer<typeof voucherSchema>;