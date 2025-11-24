import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { enrollmentSchema, EnrollmentFormData } from './types/enrollmentFormSchema';
import { useLocation } from 'react-router-dom';
import * as serverFns from '@/server/gas';
// --- Listas de opciones para los 'select' ---
const ofertas = ["ORDINARIO FORMAL COSTA", "ORDINARIO FORMAL SIERRA"];
const cursos = ["OCTAVO DE BÁSICA", "NOVENO DE BÁSICA", "DÉCIMO DE BÁSICA", "PRIMERO DE BACHILLERATO", "SEGUNDO DE BACHILLERATO", "TERCERO DE BACHILLERATO"];
const nacionalidades = ["ECUATORIANA", "VENEZOLANA", "COLOMBIANA", "PERUANA", "BOLIVIANA"];
const parentescos = ["Padre", "Madre", "Hermano/a", "Tio/a", "Abuelo/a", "Tutor/a", "Ninguno/a", "Otra"];
const asesoras = ["PATTY CORDOVA", "MARIA JOSE", "C.A. CUENCA", "C.A. STO DOMINGO", "C.A. QUITO-TUMBACO", "C.A. IBARRA", "C.A. LOJA", "C.A. GUAYAQUIL", "C.A. LOS RIOS - MANABÍ", "C.A. RUMIÑAHUI", "PRUEBA", "KAROL PUGACHI", "KAREN PUGACHI", "MATRIZ ORELLANA", "BEATRIZ PARRA", "CARLOS SANCHEZ", "ANDREA PALOMINO", "SHIRLEY VALENCIA","LUIS CAICEDO", "DARWIN SANXHEZ"];
const arraySierra = ["SEP24JUL25","SEP25JUL26"];
const arrayCosta = ["MAY24MAR25","MAY25MAR26"];
// --- Componente principal del formulario ---
const FormularioCosta: React.FC = () => {
    const location = useLocation();
    const numeroCelular = location.state?.numeroCelular;
    const [formStatus, setFormStatus] = useState<{ message: string; type: 'success' | 'pending' |'error' } | null>(null);
    const { register, handleSubmit, watch,reset, formState: { errors, isSubmitting } } = useForm<EnrollmentFormData>({
        resolver: zodResolver(enrollmentSchema),
    });
    const watchTieneExpediente = watch("tieneExpediente");
    //
    const watchOferta = watch("oferta");
    //
    const onSubmit: SubmitHandler<EnrollmentFormData> = async (data) => {
        setFormStatus({ message: 'Enviando información...', type: 'pending' });
        //
        const test = await serverFns.verificarCedulaExistente(data.oferta, 'x', data.cedulaEstudiante);
        let urlArchivo = "";
        if(data.copiaCedulaEstudiante && data.copiaCedulaEstudiante.length > 0) {
            const file = data.copiaCedulaEstudiante[0];
            const lector = new FileReader();
            urlArchivo = await new Promise<string>((resolve, reject) => {
                lector.onload = async function (e) {
                    try {
                        const base64 = e.target?.result as string;
                        const nombre = "copia_" + Date.now() + "." + file.name.split('.').pop();;
                        const url = await serverFns.subirImagenDesdeBase64(nombre, base64);
                        resolve(url);
                    }catch (err) {
                        reject(err);
                    }
                }
                lector.onerror = reject;
                lector.readAsDataURL(file); 
            });
        }
        let urlArchivo2 = "";
        if(data.copiaCedulaRepresentante && data.copiaCedulaRepresentante.length > 0) {
            const file = data.copiaCedulaRepresentante[0];
            const lector = new FileReader();
            urlArchivo2 = await new Promise<string>((resolve, reject) => {
                lector.onload = async function (e) {
                    try {
                        const base64 = e.target?.result as string;
                        const nombre = "copia_" + Date.now() + "." + file.name.split('.').pop();;
                        const url = await serverFns.subirImagenDesdeBase64(nombre, base64);
                        resolve(url);
                    }catch (err) {
                        reject(err);
                    }
                }
                lector.onerror = reject;
                lector.readAsDataURL(file); 
            });
        }
        let urlArchivo3 = "";
        if(data.copiaPlanillaLuz && data.copiaPlanillaLuz.length > 0) {
            const file = data.copiaPlanillaLuz[0];
            const lector = new FileReader();
            urlArchivo3 = await new Promise<string>((resolve, reject) => {
                lector.onload = async function (e) {
                    try {
                        const base64 = e.target?.result as string;
                        const nombre = "copia_" + Date.now() + "." + file.name.split('.').pop();
                        const url = await serverFns.subirImagenDesdeBase64(nombre, base64);
                        resolve(url);
                    }catch (err) {
                        reject(err);
                    }
                }
                lector.onerror = reject;
                lector.readAsDataURL(file); 
            });
        }
        let urlArchivo4 = "";
        if(data.actaCompromiso && data.actaCompromiso.length > 0){
            const file = data.actaCompromiso[0];
            const lector = new FileReader();
            urlArchivo4 = await new Promise<string>((resolve, reject) => {
                lector.onload = async function (e) {
                    try{
                        const base64 = e.target?.result as string;
                        const nombre = "actaCompromiso_" + Date.now() + "." + file.name.split(',').pop();
                        const url = await serverFns.subirImagenDesdeBase64(nombre, base64);
                        resolve(url);
                    }catch (err){
                        reject(err);
                    }
                }
                lector.onerror = reject;
                lector.readAsDataURL(file);
            });
        }
        try {
            if(test === false){
                const dataToSend = {
                    ...data,   
                    copiaCedulaEstudiante: urlArchivo,
                    copiaCedulaRepresentante: urlArchivo2,
                    copiaPlanillaLuz: urlArchivo3,
                    actaCompromiso: urlArchivo4,
                }
                await serverFns.sendDataFormOrdinario(dataToSend);
                setFormStatus({ message: '¡Matrícula registrada con éxito!', type: 'success' });
                reset();
            }else{
                setFormStatus({ message: 'La cédula ingresada ya se encuentra registrada.', type: 'error' });
            }
        } catch (error) {
            setFormStatus({ message: 'Error al registrar.', type: 'error' });
            return;
        }

        
    };

    // Helper para mostrar errores
    const ErrorMessage = ({ name }: { name: keyof EnrollmentFormData }) =>
        errors[name] ? <p className="mt-1 text-xs text-red-500">{errors[name]?.message as string}</p> : null;

    return (
        <div className="bg-black min-h-screen font-sans p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl mx-auto bg-[#212121] rounded-xl shadow-lg p-6 sm:p-8">
            
            {/* Sección 1: Título */}
            <div className="text-center mb-8">
                <h1 className="text-2xl sm:text-4xl font-bold text-white">Registro de matrículas</h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                
                {/* Sección 2: Oferta */}
                <div className="mb-10">
                    <h2 className="text-xl font-semibold text-white mb-4 border-b pb-3">Seleccione la oferta:</h2>
                    <div className="max-w-md">
                        <select {...register("oferta")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                            <option value="">-- Seleccione --</option>
                            {ofertas.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <ErrorMessage name="oferta" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-4 border-b pb-3">Seleccione el periodo:</h3>
                    {watchOferta === 'ORDINARIO FORMAL SIERRA' && (
                        <div className='max-w-md'>
                            <select {...register("periodo")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option value="">-- Seleccione --</option>
                                {arraySierra.map(o => <option key={o} value={o}>{o}</option> )}
                            </select>
                        </div>
                    )}
                   {watchOferta === 'ORDINARIO FORMAL COSTA' && (
                        <div className='max-w-md'>
                            <select {...register("periodo")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option value="">-- Seleccione --</option>
                                {arrayCosta.map(o => <option key={o} value={o}>{o}</option> )}
                            </select>
                        </div>
                    )}
                </div>

                {/* Sección 3: Datos del Estudiante */}
                <div className="mb-10">
                    <h2 className="text-xl font-semibold text-white mb-4 border-b pb-3">Datos del estudiante</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Nombre completo</label>
                            <input type="text" {...register("nombreEstudiante")} className="block text-sm font-bold text-black mb-1 mt-1 w-full px-3 py-2 bg-white border" />
                            <ErrorMessage name="nombreEstudiante" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Número de celular</label>
                            <input type="tel" {...register("celularEstudiante")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" defaultValue={numeroCelular}/>
                            <ErrorMessage name="celularEstudiante" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Número de cédula</label>
                            <input type="text" {...register("cedulaEstudiante")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border"  />
                            <ErrorMessage name="cedulaEstudiante" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Seleccione el género del estudiante:</label>
                            <select {...register('genero')} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option value="">-- Seleccione --</option>
                                <option value="Masculino">Masculino</option>
                                <option value="Femenino">Femenino</option>
                                <ErrorMessage name='genero'/>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Curso</label>
                            <select {...register("curso")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option value="">-- Seleccione --</option>
                                {cursos.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <ErrorMessage name="curso" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Modalidad</label>
                            <select {...register("modalidad")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option value="">-- Seleccione --</option>
                                <option value={"VIRTUAL TIME"} key={"VIRTUAL TIME"}>VIRTUAL TIME</option>
                                <option value={"VIRTUAL DAY"} key={"VIRTUAL DAY"}>VIRTUAL DAY</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Fecha de nacimiento</label>
                            <input type="date" {...register("fechaNacimiento")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                            <ErrorMessage name="fechaNacimiento" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Nacionalidad</label>
                            <select {...register("nacionalidad")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option value="">-- Seleccione --</option>
                                {nacionalidades.map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                            <ErrorMessage name="nacionalidad" />
                        </div>
                        <div className="lg:col-span-3 grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-white mb-1">Ciudad</label>
                                <input type="text" {...register("ciudad")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                                <ErrorMessage name="ciudad" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-1">Dirección de residencia</label>
                                <input type="text" {...register("direccion")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                                <ErrorMessage name="direccion" />
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Sección 4: Datos del Representante */}
                <div className="mb-10">
                    <h2 className="text-xl font-semibold text-white mb-4 border-b pb-3">Datos del representante</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Nombres completos</label>
                            <input type="text" {...register("nombreRepresentante")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                            <ErrorMessage name="nombreRepresentante" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Número de cédula</label>
                            <input type="text" {...register("cedulaRepresentante")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                            <ErrorMessage name="cedulaRepresentante" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Número de celular</label>
                            <input type="tel" {...register("celularRepresentante")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" defaultValue={numeroCelular}/>
                            <ErrorMessage name="celularRepresentante" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Correo electrónico</label>
                            <input type="email" {...register("correoRepresentante")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                            <ErrorMessage name="correoRepresentante" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">Parentesco</label>
                            <select {...register("parentesco")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option value="">-- Seleccione --</option>
                                {parentescos.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                            <ErrorMessage name="parentesco" />
                        </div>
                        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-white mb-1">Copia de cédula del estudiante</label>
                                <input type="file" {...register("copiaCedulaEstudiante")} className="file-block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                                <ErrorMessage name="copiaCedulaEstudiante" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-1">Copia de cédula del representante</label>
                                <input type="file" {...register("copiaCedulaRepresentante")} className="file-block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                                <ErrorMessage name="copiaCedulaRepresentante" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-1">Copia de la plantilla de luz</label>
                                <input type="file" {...register("copiaPlanillaLuz")} className="file-block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border" />
                                <ErrorMessage name="copiaPlanillaLuz" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">El estudiante es...</label>
                            <select {...register("tipoEstudiante")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option>Nuevo</option>
                                <option>Antiguo</option>
                                <option>Traslado</option>
                                <ErrorMessage name="tipoEstudiante" />
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-1">¿Cuenta con expediente académico?</label>
                            <select {...register("tieneExpediente")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                                <option>Si</option>
                                <option>No o incompleto</option>
                            </select>

                            {watchTieneExpediente === 'No o incompleto' && (
                                <div>
                                    <label className="block text-sm font-bold text-white mb-1">Suba el acta de compromiso</label>
                                    <input type="file" {...register("actaCompromiso")} className="file-block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border"/>
                                    <ErrorMessage name='actaCompromiso' />
                                </div>
                            )}
                        </div>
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
                    </div>
                </div>

                {/* Sección 5: Registro de asesor */}
                <div className="mb-10">
                    <h2 className="text-xl font-semibold text-white mb-4 border-b pb-3">Registro de asesor</h2>
                    <div className="max-w-md">
                        <label className="block text-sm font-bold text-white mb-1">Selecciona tu nombre</label>
                        <select {...register("nombreAsesor")} className="block text-sm font-bold text-black mb-1 w-full px-3 py-2 bg-white border">
                            <option value="">-- Seleccione --</option>
                            {asesoras.map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                        <ErrorMessage name="nombreAsesor" />
                    </div>
                </div>

                {/* Botón de envío y mensajes de estado */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                    {formStatus && (
                        <div className={`p-4 mb-4 text-sm rounded-lg ${
                            formStatus.type === 'success' 
                                ? 'bg-green-100 text-green-800' 
                                : formStatus.type === 'pending'
                                ? 'bg-orange-100 text-orange-800'
                                :'bg-red-100 text-red-800'}`
                        }>
                            {formStatus.message}
                        </div>
                    )}
                    <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 ease-in-out disabled:bg-gray-400">
                        {isSubmitting ? 'Registrando Matrícula...' : 'Registrar Matrícula'}
                    </button>
                </div>
            </form>
        </div>
        </div>
    );
};

export default FormularioCosta;
