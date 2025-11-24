import { z } from 'zod';

// --- Helpers para la validación ---
const requiredString = (message: string) => z.string({ required_error: message }).min(1, message);
const cedulaSchema = z.string().regex(/^[0-9]{10}$/, "Debe ser un número de cédula válido de 10 dígitos.");
const celularSchema = z.string().regex(/^[0-9]{12}$/, "Debe ser un número de celular válido de 10 dígitos.");
const requiredFile = z.any().refine(files => files?.length > 0, 'El archivo es requerido.');

// --- Esquema principal del formulario ---
export const enrollmentSchema = z.object({
  // Sección 2
  oferta: requiredString("La oferta es obligatoria."),
  periodo: requiredString("El periodo es obligatorio"),

  // Sección 3: Datos del estudiante
  nombreEstudiante: requiredString("El nombre del estudiante es obligatorio.").min(3),
  celularEstudiante: celularSchema,
  cedulaEstudiante: cedulaSchema,
  genero: z.enum(["Masculino", "Femenino"]),
  curso: requiredString("El curso es obligatorio."),
  modalidad: requiredString("Modalidad es obligatorio"),
  fechaNacimiento: requiredString("La fecha de nacimiento es obligatoria."),
  nacionalidad: requiredString("La nacionalidad es obligatoria."),
  ciudad: requiredString("La ciudad es obligatoria."),
  direccion: requiredString("La dirección es obligatoria.").min(5),

  // Sección 4: Datos del representante
  nombreRepresentante: requiredString("El nombre del representante es obligatorio.").min(3),
  cedulaRepresentante: cedulaSchema,
  celularRepresentante: celularSchema,
  correoRepresentante: requiredString("El correo es obligatorio.").email("Debe ser un correo electrónico válido."),
  parentesco: requiredString("El parentesco es obligatorio."),
  copiaCedulaEstudiante: requiredFile,
  copiaCedulaRepresentante: requiredFile,
  copiaPlanillaLuz: requiredFile,
  tieneExpediente: z.enum(["Si", "No o incompleto"]),
  actaCompromiso: requiredFile.optional(),
  observacionDocumentacion: z.string().optional(),
  tipoEstudiante: z.enum(["Nuevo", "Antiguo", "Traslado"]),

  // Sección 5: Datos del asesor
  nombreAsesor: requiredString("Debe seleccionar su nombre."),
}).superRefine((data, ctx) => {
  // Añadir más reglas según sea necesario...
  if (data.tieneExpediente === "No o incompleto" && !data.actaCompromiso?.length) {
      ctx.addIssue({ 
          code: "custom", 
          message: "Debe subir el acta de compromiso.", 
          path: ["actaCompromiso"] 
      });
  }
});

// Inferir el tipo de TypeScript desde el esquema de Zod
export type EnrollmentFormData = z.infer<typeof enrollmentSchema>;