import { z } from 'zod';

// Helper para archivos (simplificado)
const fileSchema = z.any().refine(files => files?.length > 0, 'El archivo es requerido.');

export const enrollmentSchema = z.object({
    // Sección 2
    fechaMatricula: z.string().min(1, "La fecha de matrícula es requerida."),
    tipoIdentidad: z.enum(["Cédula", "Pasaporte", "Carnet de refugiado", "DNI extranjero"]),
    numeroIdentidad: z.string().min(5, "El número de identidad es muy corto."),
    verificacionIdentidad: fileSchema,

    // Sección 3
    apellidos: z.string().min(2, "Los apellidos son requeridos."),
    nombres: z.string().min(2, "Los nombres son requeridos."),
    fechaNacimiento: z.string().min(1, "La fecha de nacimiento es requerida."),
    correoPersonal: z.string().email("Debe ser un correo electrónico válido."),
    genero: z.enum(["Masculino", "Femenino"]),
    embarazo: z.enum(["Si", "No"]).optional(),
    etnia: z.enum(["Mestizo", "Afroecuatoriano", "Indígena", "Blanco", "Montubio", "Otra..."]),
    puebloIndigena: z.string().optional(),
    esPPL: z.enum(["Si", "No"]),
    centroPPL: z.string().optional(),
    //nacionalidad: z.string().min(2, "La nacionalidad es requerida."),
    periodo: z.string(),
    //Origen
    paisOrigen: z.string().min(2, "El país de origen es requerido."),
    regionOrigen: z.string().optional(),
    provinciaOrigen: z.string().optional(),
    cantonOrigen: z.string().optional(),  
    // Residencia
    paisResidencia: z.string().min(2, "El país de residencia es requerido."),
    regionResidencia: z.string().optional(),
    provinciaResidencia: z.string().optional(),
    cantonResidencia: z.string().optional(),
    parroquiaResidencia: z.string().min(2, "La parroquia es requerida."),
    direccionDomicilio: z.string().min(5, "La dirección es requerida."),

    //codigoPaisCelular: z.string().min(2, "Seleccione un código."),
    numeroCelular: z.string().min(7, "El número de celular no es válido."),
    tieneRepresentante: z.enum(["Si", "No"]),
    nombreRepresentante: z.string().optional(),
    cedulaRepresentante: z.string().optional(),
    celularRepresentante: z.string().optional(),
    numeroSecundario: z.string().optional(),
    tieneDiscapacidad: z.enum(["Si", "No"]),
    tipoDiscapacidad: z.string().optional(),
    gradoDiscapacidad: z.string().optional(),
    tieneHijos: z.enum(["Si", "No"]),
    cuantosHijos: z.string().optional(),
    rangoEdadHijos: z.string().optional(),

    // Sección 4
    curso: z.string().min(1, "Debe seleccionar un curso."),
    tipoEstudiante: z.enum(["Nuevo", "Antiguo", "Reinsertado"]),
    postulaBeca: z.enum(["Si", "No"]),
    modalidadEstudio: z.enum(["Virtual", "Modular"]),
    horasCampoAccion: z.enum(["80 HORAS", "160 HORAS", "NINGUNA"]),
    tieneExpediente: z.enum(["Si", "No o incompleto"]),
    actaCompromiso: fileSchema.optional(),
    observacionDocumentacion: z.string().optional(),
    anosRezago: z.string().regex(/^\d+$/, "Solo se admiten números."),
    nombreAsesor: z.string().min(2, "Debe seleccionar un asesor."),
    centroAtencion: z.string().min(2, "Debe seleccionar un centro."),
    esReferido: z.enum(["Si", "No"]),
    nombreReferido: z.string().optional(),

    // Sección 5
    situacionLaboral: z.string().min(2, "Campo requerido."),
    actividadEconomica: z.string().min(2, "Campo requerido."),
    beneficiarioBono: z.enum(["Si", "No"]),
    estadoCivil: z.string().min(2, "Campo requerido."),
    codigoElectrico: z.string().min(10, "El código debe tener 10 dígitos."),
    verificacionCodigoElectrico: fileSchema,
}).superRefine((data, ctx) => {
    // Lógica condicional compleja
    if (data.genero === "Femenino" && !data.embarazo) {
        ctx.addIssue({ code: "custom", message: "Debe indicar si está en embarazo.", path: ["embarazo"] });
    }
    if (data.esPPL === "Si" && !data.centroPPL) {
        ctx.addIssue({ code: "custom", message: "Debe ingresar el nombre del centro.", path: ["centroPPL"] });
    }
    // Añadir más reglas según sea necesario...
    if (data.tieneExpediente === "No o incompleto" && !data.actaCompromiso?.length) {
        ctx.addIssue({ 
            code: "custom", 
            message: "Debe subir el acta de compromiso.", 
            path: ["actaCompromiso"] 
        });
    }
    if (data.esReferido === "Si" && !data.nombreReferido) {
        ctx.addIssue({ 
            code: "custom", 
            message: "Debe ingresar el nombre del referidor.", 
            path: ["nombreReferido"] 
        });
    }
});

export type EnrollmentFormData = z.infer<typeof enrollmentSchema>;