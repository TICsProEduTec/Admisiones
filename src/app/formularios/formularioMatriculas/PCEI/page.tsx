import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { enrollmentSchema, EnrollmentFormData } from './types/formSchema';
import { regiones, provinciasPorRegion, cantonesPorProvincia } from './data/ecuadorData';
import * as serveFns from '@/server/gas';
import { set } from 'zod';
import { useLocation } from 'react-router-dom';
//import { url } from 'inspector';
//import { set } from 'zod';


// Componente reutilizable para Inputs para no repetir clases de Tailwind
const Input = ({ label, name, register, error, ...rest }: any) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-sm font-medium text-white">{label}</label>
    <input id={name} {...register(name)} {...rest} className={`mt-1 block w-full px-3 py-2 bg-white border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`} />
    {error && <p className="mt-1 text-xs text-red-500">{error.message}</p>}
  </div>
);

const Select = ({ label, name, register, error, children, ...rest }: any) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-sm font-medium text-white">{label}</label>
    <select id={name} {...register(name)} {...rest} className={`mt-1 block w-full px-3 py-2 bg-white border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}>
      {children}
    </select>
    {error && <p className="mt-1 text-xs text-red-500">{error.message}</p>}
  </div>
);


const FormularioPCEI: React.FC = () => {
    const location = useLocation();
    const numeroCelular = location.state?.numeroCelular;
    const [formStatus, setFormStatus] = useState<{ message: string; type: 'success' | 'pending' | 'error' } | null>(null);
    const { register, handleSubmit, control, watch, reset, formState: { errors } } = useForm<EnrollmentFormData>({
        resolver: zodResolver(enrollmentSchema),
            defaultValues: {
                // Valores por defecto
                periodo: "ENE26JUN26",
                tipoIdentidad: "Cédula",
                genero: "Masculino",
                esPPL: "No",
                paisResidencia: "Ecuador",
                paisOrigen: "Ecuador",
                tieneRepresentante: "No",
                tieneDiscapacidad: "No",
                tieneHijos: "No",
                esReferido: "No",
                beneficiarioBono: "No"
            }
    });
    // 'Watch' para observar cambios y mostrar campos condicionalmente
    const watchTipoIdentidad = watch("tipoIdentidad");
    const watchGenero = watch("genero");
    const watchEtnia = watch("etnia");
    const watchEsPPL = watch("esPPL");
    const watchPaisResidencia = watch("paisResidencia");
    const watchPaisOrigen = watch("paisOrigen");
    const watchRegionResidencia = watch("regionResidencia");
    const watchRegionOrigen = watch("regionOrigen");
    const watchProvinciaResidencia = watch("provinciaResidencia");
    const watchProvinciaOrigen = watch("provinciaOrigen");
    const watchTieneRepresentante = watch("tieneRepresentante");
    const watchTieneDiscapacidad = watch("tieneDiscapacidad");
    const watchTieneHijos = watch("tieneHijos");
    const watchTieneExpediente = watch("tieneExpediente");
    const watchEsReferido = watch("esReferido");
    const [verificacionCedula, setVerificacionCedula] = useState<string>("");
    //const [urlArchivo, setUrlArchivo] = useState<string>("");
    //const [urlArchivo2, setUrlArchivo2] = useState<string>("");
     // Función para subir imagen y obtener la URL usando FileReader y serveFns
    /*
    function subirImagen(event: React.ChangeEvent<HTMLInputElement>, tipo: string) {
        const file = event.target.files?.[0];
        if (!file) {
            setFormStatus({ message: "Selecciona una imagen primero", type: "error" });
            return;
        }
        const lector = new FileReader();
        lector.onload = async function (e) {
            if (!e.target) {
                setFormStatus({ message: "Error al leer el archivo. Intente de nuevo.", type: "error" });
                return;
            }
            const base64 = e.target.result as string;
            const nombre = "imagen_" + Date.now() + "." + file.name.split('.').pop();
            try {
                if (tipo === "verificacionIdentidad") {
                    // Aquí podrías guardar la URL en el estado o en el 
                    const url = await serveFns.subirImagenDesdeBase64(nombre, base64);
                    // formulario si lo necesitas
                    setUrlArchivo(url);
                } else if (tipo === "verificacionCodigoElectrico") {
                    const url = await serveFns.subirImagenDesdeBase64(nombre, base64);
                    // Igual para el otro tipo
                    setUrlArchivo2(url);
                }
            } catch (error) {
                setFormStatus({ message: "Error al subir la imagen. Intente de nuevo.", type: "error" });
            }
        };
        lector.readAsDataURL(file);
    }
    */
    const onSubmit: SubmitHandler<EnrollmentFormData> = async (data) => {
        setFormStatus({ message: 'Enviando información...', type: 'pending' });
        //
        const test= await serveFns.verificarCedulaExistente('Colegio PCEI Rafael Galeth', data.periodo, data.numeroIdentidad);
        console.log('Verificación de cédula1:', test);
        //subir verificacion del acta de compromiso
        let urlArchivo = "";
        if (data.verificacionIdentidad && data.verificacionIdentidad.length > 0) {
            const file = data.verificacionIdentidad[0];
            const lector = new FileReader();
            urlArchivo = await new Promise<string>((resolve, reject) => {
                lector.onload = async function (e) {
                    try {
                        const base64 = e.target?.result as string;
                        const nombre = "imagen_" + Date.now() + "." + file.name.split('.').pop();
                        const url = await serveFns.subirImagenDesdeBase64(nombre, base64);
                        resolve(url);
                    } catch (err) {
                        reject(err);
                    }
                };
                lector.onerror = reject;
                lector.readAsDataURL(file);
            });
        }
        // Subir verificación de código eléctrico si existe
        let urlArchivo2 = "";
        if (data.verificacionCodigoElectrico && data.verificacionCodigoElectrico.length > 0) {
            const file2 = data.verificacionCodigoElectrico[0];
            const lector2 = new FileReader();
            urlArchivo2 = await new Promise<string>((resolve, reject) => {
                lector2.onload = async function (e) {
                    try {
                        const base64 = e.target?.result as string;
                        const nombre = "imagen_" + Date.now() + "." + file2.name.split('.').pop();
                        const url = await serveFns.subirImagenDesdeBase64(nombre, base64);
                        resolve(url);
                    } catch (err) {
                        reject(err);
                    }
                };
                lector2.onerror = reject;
                lector2.readAsDataURL(file2);
            });
        }      
        // Subir acta de compromiso
        let urlArchivo3 = "";
        if(data.actaCompromiso && data.actaCompromiso.length > 0){
            const file3 = data.actaCompromiso[0];
            const lector3 = new FileReader();
            urlArchivo3 = await new Promise<string>((resolve, reject) => {
                lector3.onload = async function (e) {
                    try {
                        const base64 = e.target?.result as string;
                        const nombre = "actaCompromiso_" + Date.now() + "." + file3.name.split('.').pop();
                        const url = await serveFns.subirImagenDesdeBase64(nombre, base64);
                        resolve(url)
                    }   catch (err){
                        reject(err);
                    }                 
                };
                lector3.onerror = reject;
                lector3.readAsDataURL(file3)
            });
        }
        // Envio a Google Apps Script
        try {
            console.log('Preuba de verificación de cédula:', test);
            if(test === false){
                const dataToSend = {
                    ...data,
                    verificacionIdentidad: urlArchivo,
                    verificacionCodigoElectrico: urlArchivo2,
                    actaCompromiso: urlArchivo3,
                }
                await serveFns.sendDataFormPCEI(dataToSend);
                setFormStatus({ message: '¡Inscripción enviada con éxito!', type: 'success' });
                reset();
            }else{
                setFormStatus({ message: 'La cédula ingresada ya se encuentra registrada.', type: 'error' });
            }
            
        } catch (error) {
            console.error('Error al enviar el formularios:', error);
            setFormStatus({ message: 'Error al enviar el formulario. Intente de nuevo.', type: 'error' });
            return;
        }
            
    };
    const getIdentityLabel = () => {
    switch (watchTipoIdentidad) {
        case "Cédula": return "Ingrese el número de cédula";
        case "Pasaporte": return "Ingrese los dígitos del pasaporte";
        case "Carnet de refugiado": return "Ingrese los dígitos del carnet de refugiado";
        case "DNI extranjero": return "Ingrese los dígitos del DNI";
        default: return "Número de Identidad";
    }
    };

   

    return (
        <div className="bg-black min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto bg-[#212121] rounded-lg shadow-xl p-6 sm:p-8">
                
                {/* Sección 1: Título */}
                <div className="mb-8 border-b pb-4">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white text-center">FORMULARIO DE INSCRIPCIONES PCEI</h1>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    {/*======================== INICIO SECCIÓN 2 ============================== */}
                    <div className="mb-10">
                        <h2 className="text-xl font-semibold text-white">Proceso de Matrículas</h2>
                        <p className="text-sm text-white mb-4">Matrículas para el periodo de ENE26JUN26</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Periodo" name="periodo" register={() => register("periodo")} error={errors.periodo} defaultValue="ENE26JUN26" disabled />
                            
                            <div className="mb-4">
                                <label htmlFor="fechaMatricula" className="block text-sm font-medium text-white">Fecha de Matrícula</label>
                                <input
                                    id="fechaMatricula"
                                    type="date"
                                    {...register("fechaMatricula")}
                                    className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.fechaMatricula ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                                />
                                {errors.fechaMatricula && <p className="mt-1 text-xs text-red-500">{errors.fechaMatricula.message}</p>}
                            </div>
                            <Select label="Tipo de Identidad" name="tipoIdentidad" register={register} error={errors.tipoIdentidad}>
                                <option>Cédula</option>
                                <option>Pasaporte</option>
                                <option>Carnet de refugiado</option>
                                <option>DNI extranjero</option>
                            </Select>

                            <Input label={getIdentityLabel()} name="numeroIdentidad" register={register} error={errors.numeroIdentidad} />

                            <Input label="Verificación del Documento (Subir imagen)" name="verificacionIdentidad" type="file" register={register} error={errors.verificacionIdentidad}/>
                        </div>
                    </div>
                    {/* ======================= INICIO SECCIÓN 3 ============================== */}
                    <div className="mb-10">
                        <h2 className="text-xl font-semibold text-white">Datos del Estudiante</h2>
                        <p className="text-sm text-white mb-4">Ingrese los datos del estudiante</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Apellidos" name="apellidos" register={register} error={errors.apellidos} />
                            <Input label="Nombres" name="nombres" register={register} error={errors.nombres} />
                            {/* Más campos de la sección 3 aquí... */}
                            <div className="mb-4">
                                <label htmlFor="fechaNacimiento" className="block text-sm font-medium text-white">Fecha de Nacimiento</label>
                                <input
                                    id="fechaNacimiento"
                                    type="date"
                                    {...register("fechaNacimiento")}
                                    className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.fechaNacimiento ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                                />
                                {errors.fechaNacimiento && <p className="mt-1 text-xs text-red-500">{errors.fechaNacimiento.message}</p>}
                            </div>

                            <Input label="Correo electrónico personal" name="correoPersonal" type="email" register={register} error={errors.correoPersonal} />

                            <Select label="Género" name="genero" register={register} error={errors.genero}>
                                <option>Masculino</option>
                                <option>Femenino</option>
                            </Select>

                            {watchGenero === 'Femenino' && (
                                <Select label="¿Se encuentra en situación de embarazo?" name="embarazo" register={register} error={errors.embarazo}>
                                    <option value="">Seleccione...</option>
                                    <option>Si</option>
                                    <option>No</option>
                                </Select>
                            )}
                            {/*Etnia*/}
                            <Select label="Etnia" name="etnia" register={register} error={errors.etnia}>
                                <option>Mestizo</option>
                                <option>Afroecuatoriano</option>
                                <option>Indígena</option>
                                <option>Blanco</option>
                                <option>Montubio</option>
                                <option>Otra...</option>
                            </Select>
                            {watchEtnia === 'Indígena' ? (
                                <>
                                    <Select label="¿A que pueblo pertenece?" name="puebloIndigena" register={register} error={errors.puebloIndigena}>
                                        <option>Achuar</option>
                                        <option>Andor</option>
                                        <option>AI (cofán)</option>
                                        <option>PAI (secoya)</option>
                                        <option>Shiwiar</option>
                                        <option>Shuar</option>
                                        <option>Wao</option>
                                        <option>Sapara</option>
                                        <option>Kichwa</option>
                                        <option>Awa</option>
                                        <option>Chachi</option>
                                        <option>Tsa'chi</option>
                                        <option>Tsáchila</option>
                                        <option>Waorani</option>
                                        <option>Otro...</option>
                                    </Select>
                                </>
                            ):(
                                <>
                                </>
                            )}
                            {/*Alumno PPL*/}
                            <Select label="¿Es PPL (Privado de Libertad)?" name="esPPL" register={register} error={errors.esPPL}>
                                <option>Si</option>
                                <option>No</option>
                            </Select>
                            {watchEsPPL === 'Si' ? (
                                <Input label="Centro PPL" name="centroPPL" register={register} error={errors.centroPPL} />
                            ):(<></>)}
                            {/*País de origen*/}
                            <Select label="País de Origen" name="paisOrigen" register={register} error={errors.paisOrigen}>
                                <option>Ecuador</option>
                                <option>Colombia</option>
                                <option>Venezuela</option>
                                <option>Otro...</option>    
                            </Select>
                            {watchPaisOrigen === 'Ecuador' ? (
                                <>
                                    <Select label="Región de Origen" name="regionOrigen" register={register} error={errors.regionOrigen}>
                                        <option value="">Seleccione una región</option>
                                        {regiones.map(r => <option key={r} value={r}>{r}</option>)}
                                    </Select>
                                    
                                    {watchRegionOrigen && (
                                        <Select label="Provincia de Origen" name="provinciaOrigen" register={register} error={errors.provinciaOrigen}>
                                            <option value="">Seleccione una provincia</option>
                                            {provinciasPorRegion[watchRegionOrigen as keyof typeof provinciasPorRegion]?.map(p => <option key={p} value={p}>{p}</option>)}
                                        </Select>
                                    )}
                                    
                                    {watchProvinciaOrigen && (
                                        <Select label="Cantón de Origen" name="cantonOrigen" register={register} error={errors.cantonOrigen}>
                                            <option value="">Seleccione un cantón</option>
                                            {cantonesPorProvincia[watchProvinciaOrigen as keyof typeof cantonesPorProvincia]?.map(c => <option key={c} value={c}>{c}</option>)}
                                        </Select>
                                    )}
                                </>
                            ): (
                                <>
                                    <Input label="Región/Estado de Origen" name="regionOrigen" register={register} error={errors.regionOrigen} />
                                    <Input label="Provincia de Origen" name="provinciaOrigen" register={register} error={errors.provinciaOrigen} />
                                    <Input label="Cantón/Ciudad de Origen" name="cantonOrigen" register={register} error={errors.cantonOrigen} />
                                </>
                            )}
                            
                            {/* Lógica de residencia */}
                            <Select label="País de Residencia" name="paisResidencia" register={register} error={errors.paisResidencia}>
                                <option>Ecuador</option>
                                <option>Colombia</option>
                                <option>Venezuela</option>
                                <option>Otro...</option>
                            </Select>

                            {watchPaisResidencia === 'Ecuador' ? (
                                <>
                                    <Select label="Región de Residencia" name="regionResidencia" register={register} error={errors.regionResidencia}>
                                        <option value="">Seleccione una región</option>
                                        {regiones.map(r => <option key={r} value={r}>{r}</option>)}
                                    </Select>
                                    
                                    {watchRegionResidencia && (
                                        <Select label="Provincia de Residencia" name="provinciaResidencia" register={register} error={errors.provinciaResidencia}>
                                            <option value="">Seleccione una provincia</option>
                                            {provinciasPorRegion[watchRegionResidencia as keyof typeof provinciasPorRegion]?.map(p => <option key={p} value={p}>{p}</option>)}
                                        </Select>
                                    )}
                                    
                                    {watchProvinciaResidencia && (
                                        <Select label="Cantón de Residencia" name="cantonResidencia" register={register} error={errors.cantonResidencia}>
                                            <option value="">Seleccione un cantón</option>
                                            {cantonesPorProvincia[watchProvinciaResidencia as keyof typeof cantonesPorProvincia]?.map(c => <option key={c} value={c}>{c}</option>)}
                                        </Select>
                                    )}
                                </>
                            ) : (
                                <>
                                <Input label="Región/Estado de Residencia" name="regionResidencia" register={register} error={errors.regionResidencia} />
                                <Input label="Provincia de Residencia" name="provinciaResidencia" register={register} error={errors.provinciaResidencia} />
                                <Input label="Cantón/Ciudad de Residencia" name="cantonResidencia" register={register} error={errors.cantonResidencia} />
                                </>
                            )}
                            <Input label="Parroquia de Residencia" name="parroquiaResidencia" register={register} error={errors.parroquiaResidencia} />
                            <Input label="Dirección de Domicilio (Barrio y Calles)" name="direccionDomicilio" register={register} error={errors.direccionDomicilio} />
                            <Input label="Ingrese el número de Celular del estudiantes" name="numeroCelular" type="tel" register={register} error={errors.numeroCelular} defaultValue={numeroCelular}/>
                            <Select label="¿El estudiante tiene representante?" name="tieneRepresentante" register={register} error={errors.tieneRepresentante}>
                                <option>Si</option>
                                <option>No</option>
                            </Select>
                            {watchTieneRepresentante === 'Si' && (
                                <>
                                    <Input label="Nombres completos del Representante" name="nombreRepresentante" register={register} error={errors.nombreRepresentante} />
                                    <Input label="Cédula del Representante" name="cedulaRepresentante" register={register} error={errors.cedulaRepresentante} />
                                    <Input label="Celular del Representante" name="celularRepresentante" type="tel" register={register} error={errors.celularRepresentante} />
                                </>
                            )}
                            <Input label="Número de teléfono secundario" name="numeroSecundario" type="tel" register={register} error={errors.numeroSecundario} defaultValue={numeroCelular}/>
                            <Select label="¿El estudiante tiene alguna discapacidad?" name="tieneDiscapacidad" register={register} error={errors.tieneDiscapacidad}>
                                <option>Si</option>
                                <option>No</option>
                            </Select>
                            {watchTieneDiscapacidad === 'Si' && (
                                <>
                                    <Select label="Tipo de Discapacidad" name="tipoDiscapacidad" register={register} error={errors.tipoDiscapacidad}>
                                        <option>Visual</option>
                                        <option>Auditiva</option>
                                        <option>Motora</option>
                                        <option>Intelectual</option>
                                        <option>Psicosocial</option>
                                        <option>Otra...</option>
                                    </Select>
                                    <Input label="¿Cual es el grado de Discapacidad (%)" name="gradoDiscapacidad" type="number" register={register} error={errors.gradoDiscapacidad} />
                                </>
                            )}
                            <Select label="¿El estudiante tiene hijos?" name="tieneHijos" register={register} error={errors.tieneHijos}>
                                <option>Si</option>
                                <option>No</option>
                            </Select>
                            {watchTieneHijos === 'Si' && (
                                <>
                                    <Select label="¿Cuántos hijos tiene?" name="cuantosHijos" register={register} error={errors.cuantosHijos}>
                                        <option>1</option>
                                        <option>2</option>
                                        <option>3</option>
                                        <option>4</option>
                                        <option>5 o más</option>
                                    </Select>
                                    <Select label="Rango de edad de los hijos" name="rangoEdadHijos" register={register} error={errors.rangoEdadHijos}>
                                        <option>Edad de 0 - 5 años</option>
                                        <option>Edad de 6 - 17 años</option>
                                        <option>Edad de 18 años en adelante</option>
                                        <option>En estado de gestación</option>
                                    </Select>
                                </>
                            )}
                            {/* ... Resto de campos de la Sección 3 ... */}
                        </div>
                    </div>
                    {/* ======================= INICIO SECCIÓN 4 ============================== */}
                    <div className="mb-10">
                        <h2 className="text-xl font-semibold text-white">Datos Académicos</h2>
                        <p className="text-sm text-white mb-4">Seleccione los siguientes datos</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <Select label="Curso" name="curso" register={register} error={errors.curso}>
                                <option value="">Seleccione un curso...</option>
                                <option>8VO E.G.B</option>
                                <option>9NO E.G.B</option>
                                <option>10MO E.G.B</option>
                                <option>1RO BACHILLERATO</option>
                                <option>2DO BACHILLERATO</option>
                                <option>3RO BACHILLERATO</option>
                            </Select>

                            <Select label="El estudiante es..." name="tipoEstudiante" register={register} error={errors.tipoEstudiante}>
                                <option>Nuevo</option>
                                <option>Antiguo</option>
                                <option>Reinsertado</option>
                            </Select>

                            <Select label="¿El estudiante postulará a un proceso de beca?" name="postulaBeca" register={register} error={errors.postulaBeca}>
                                <option>Si</option>
                                <option>No</option>
                            </Select>

                            <Select label="Modalidad de estudio" name="modalidadEstudio" register={register} error={errors.modalidadEstudio}>
                                <option>Virtual</option>
                                <option>Modular</option>
                            </Select>

                            <Select label="Horas aprobadas del campo de acción" name="horasCampoAccion" register={register} error={errors.horasCampoAccion}>
                                <option>80 HORAS</option>
                                <option>160 HORAS</option>
                                <option>NINGUNA</option>
                            </Select>

                            <Select label="¿Cuenta con expediente académico?" name="tieneExpediente" register={register} error={errors.tieneExpediente}>
                                <option>Si</option>
                                <option>No o incompleto</option>
                            </Select>

                            {watchTieneExpediente === 'No o incompleto' && (
                                <Input label="Suba el acta de compromiso" name="actaCompromiso" type="file" register={register} error={errors.actaCompromiso} />
                            )}

                            <Input label="Años de rezago educativo" name="anosRezago" type="number" register={register} error={errors.anosRezago} />

                            <div className="md:col-span-2">
                                <label htmlFor="observacionDocumentacion" className="block text-sm font-medium text-white">OBSERVACIÓN DE DOCUMENTACIÓN (REGISTRAR DOCUMENTOS RECIBIDOS Y PENDIENTES)</label>
                                <textarea
                                    id="observacionDocumentacion"
                                    {...register("observacionDocumentacion")}
                                    rows={3}
                                    className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.observacionDocumentacion ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                                ></textarea>
                                {errors.observacionDocumentacion && <p className="mt-1 text-xs text-red-500">{errors.observacionDocumentacion.message}</p>}
                            </div>

                            <Select label="Seleccione el nombre de asesor" name="nombreAsesor" register={register} error={errors.nombreAsesor}>
                                <option value="">Seleccione...</option>
                                {[ "Carla Tandazo", "Wendy Utreras", "Milton Moreira", "Jenny Daul", "Fernando Freire", "Martha Arizaga", "Gabriela Díaz", "Armando Salas", "Carlos Humberto Ronquillo", "Daniel Sisalima", "Ana Cabezas", "Katherine Reyes", "Janneth Reyes", "Segundo Solano", "Katty Gutiérrez", "Jenny Gutiérrez", "Stalin Sarango", "Wendy Charfuelan", "Mileidy Trujillo", "Evelin Moran", "Lucia Lara", "Patty Cordova", "Maria Jose", "Evelyn Ashqui", "Jennifer Pin", "Daniela Martinez", "KAROL PUGACHI", "KAREN PUGACHI","Otra..."].map(name => <option key={name} value={name}>{name}</option>)}
                            </Select>

                            <Select label="Centro de atención" name="centroAtencion" register={register} error={errors.centroAtencion}>
                                <option value="">Seleccione...</option>
                                {[ "CA STO. DOMINGO", "CA QUITO TUMBACO", "CA IBARRA", "CA GUAYAQUIL", "MATRIZ ORELLANA", "CA LOJA", "CA CUENCA", "CA TENA", "CA LOS RIOS", "CA QUEVEDO", "CA MANTA", "CA PORTOVIEJO", "CA CHONE", "CA JIPIJAPA", "CA ESMERALDAS", "CA AMBATO", "CA MACHALA", "CA TULCAN", "CA EL ORO", "BEATRIZ PARRA", "CARLOS SANCHEZ", "ANDREA PALOMINO", "SHIRLEY VALENCIA","LUIS CAICEDO", "DARWIN SANXHEZ"].map(center => <option key={center} value={center}>{center}</option>)}
                            </Select>

                            <Select label="¿El estudiante es referido?" name="esReferido" register={register} error={errors.esReferido}>
                                <option>Si</option>
                                <option>No</option>
                            </Select>

                            {watchEsReferido === 'Si' && (
                                <Input label="Ingrese el nombre del Referidor" name="nombreReferido" register={register} error={errors.nombreReferido} />
                            )}

                        </div>
                    </div>
                    {/* ======================= INICIO SECCIÓN 5 ============================== */}
                    <div className="mb-10">
                        <h2 className="text-xl font-semibold text-white">Estado del Estudiante</h2>
                        <p className="text-sm text-white mb-4">Seleccione las siguientes opciones</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <Select label="Situación laboral" name="situacionLaboral" register={register} error={errors.situacionLaboral}>
                                <option value="">Seleccione...</option>
                                <option>Empleado privado</option>
                                <option>Empleado público</option>
                                <option>Desempleado</option>
                                <option>Ama de casa</option>
                            </Select>

                            <Select label="Actividad económica" name="actividadEconomica" register={register} error={errors.actividadEconomica}>
                                <option value="">Seleccione...</option>
                                {[ "Agropecuaria", "Artesanal", "Comercial", "Servicio", "Domestica", "Agricultura", "Minas y canteras", "Salud", "Mensajería y cor", "Seguridad", "Construcción", "Servicio público", "Ninguna", "Otra..." ].map(activity => <option key={activity} value={activity}>{activity}</option>)}
                            </Select>

                            <Select label="¿Es beneficiario del bono?" name="beneficiarioBono" register={register} error={errors.beneficiarioBono}>
                                <option>Si</option>
                                <option>No</option>
                            </Select>

                            <Select label="Estado civil" name="estadoCivil" register={register} error={errors.estadoCivil}>
                                <option value="">Seleccione...</option>
                                <option>Soltero/a</option>
                                <option>Casado/a</option>
                                <option>En unión de hecho</option>
                                <option>Divorciado</option>
                                <option>Viudo/a</option>
                                <option>En unión libre</option>
                            </Select>

                            <Input label="Código único eléctrico" name="codigoElectrico" register={register} error={errors.codigoElectrico} />

                            <Input label="Verificación del código único eléctrico" name="verificacionCodigoElectrico" type="file" register={register} error={errors.verificacionCodigoElectrico} />

                        </div>
                    </div>
                    {/* Botón de envío y mensajes de estado */}
                    <div className="mt-8 pt-6 border-t">
                        {formStatus && (
                            <div className={`p-4 mb-4 text-sm rounded-lg 
                                ${formStatus.type === 'success' 
                                    ? 'bg-green-100 text-green-700' 
                                    : formStatus.type === 'pending'
                                    ? 'bg-orange-100 text-orange-800'
                                    : 'bg-red-100 text-red-700'}`}
                                >
                                {formStatus.message}
                            </div>
                        )}
                        <button type="submit"  className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-300">
                            Enviar Inscripción
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
    };

export default FormularioPCEI;