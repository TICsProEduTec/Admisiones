import React, { useState, useEffect, useCallback} from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { voucherSchema, VoucherFormData } from './voucherFormSchema';
import { studentsByCourse, accountsByBank, courses, banks, asesorNames } from './voucherData';
import * as serverFns from '@/server/gas';
import { useLocation } from 'react-router-dom';
// Componentes reutilizables para mantener el código limpio
const Input = ({ label, name, register, error, ...rest }: any) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-sm font-bold text-white mb-1">{label}</label>
    <input id={name} {...register(name)} {...rest} className={`mt-1 block w-full px-3 py-2 bg-white border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`} />
    {error && <p className="mt-1 text-xs text-red-500">{error.message}</p>}
  </div>
);

const Select = ({ label, name, register, error, children, ...rest }: any) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-sm font-bold text-white mb-1">{label}</label>
    <select id={name} {...register(name)} {...rest} className={`mt-1 block w-full px-3 py-2 bg-white border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}>
      {children}
    </select>
    {error && <p className="mt-1 text-xs text-red-500">{error.message}</p>}
  </div>
);
export default function FormularioPagos(){
    const location = useLocation();
    const numeroCelular = location.state?.numeroCelular;
    const [formStatus, setFormStatus] = useState<{ message: string; type: 'success' | 'pending' | 'error' } | null>(null);
    const [listStudents, setListStudents] = useState<string[]>([]);
    const [loadingStudents, setLoadingStudents] = useState(false);
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<VoucherFormData>({
        resolver: zodResolver(voucherSchema),
    });
    // 'Watch' para observar campos que controlan la lógica condicional
    const watchInstitucion = watch('institucion');
    const watchCurso = watch('curso');
    const watchBanco = watch('tipoCuentaBanco');
    const [watchPeriodo, setWatchPeriodo] = useState<string | undefined>(undefined);

    const onSubmit: SubmitHandler<VoucherFormData> = async (data) => {
        setFormStatus({ message: 'Enviando información...', type: 'pending' });
        let urlArchivo = "";
        if(data.comprobanteArchivo && data.comprobanteArchivo.length > 0) {
            const file = data.comprobanteArchivo[0];
            const lector = new FileReader();
            urlArchivo = await new Promise<string>((resolve, reject) => {
                lector.onload = async function (e) {
                    try {
                        const base64 = e.target?.result as string;
                        const nombre = "comprobante_" + Date.now() + "." + file.name.split('.').pop();;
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
        try {
            const dataToSend = {
                ...data,
                comprobanteArchivo: urlArchivo,
            }
            await serverFns.sendDataFormComprobantes(dataToSend);
            await serverFns.cambioEstadoPerdido(numeroCelular,'VALIDANDO PAGO');
            setFormStatus({ message: '¡Comprobante registrado con éxito!', type: 'success' });
            reset();
        } catch (error) {
            setFormStatus({ message: 'Error al registrar el comprobante.', type: 'error' });
        }
        
    };
    const handleListStudents = useCallback(async (curso: string, periodo: string, institucion: string) => {
        try {
            setFormStatus(null);
            setLoadingStudents(true);
            console.log("Obteniendo estudiantes para curso:", curso, "periodo:", periodo, "institución:", institucion);
            const students = await serverFns.obtenerEstudiantesPorCursoYPeriodo(curso, periodo, institucion);
            setListStudents(students || []);
        } catch (error) {
            console.error("Error al obtener estudiantes:", error);
            setFormStatus({ message: 'Error al obtener estudiantes. Intente nuevamente.', type: 'error' });
            setListStudents([]);
        } finally {
            setLoadingStudents(false);
        }
    }, []);
    // Actualiza la lista de estudiantes cuando cambian curso o institución
    useEffect(() => {
        if (watchCurso && watchPeriodo && watchInstitucion) {
            if( watchInstitucion === "Colegio PCEI Rafael Galeth"){
                const cursoMap: Record<string, string> = {
                    'OCTAVO DE BÁSICA': '8VO E.G.B',
                    'NOVENO DE BÁSICA': '9NO E.G.B',
                    'DÉCIMO DE BÁSICA': '10MO E.G.B',
                    'PRIMERO DE BACHILLERATO': '1RO BACHILLERATO',
                    'SEGUNDO DE BACHILLERATO': '2DO BACHILLERATO',
                    'TERCERO DE BACHILLERATO': '3RO BACHILLERATO',
                };
                const cursoApi = cursoMap[watchCurso] || watchCurso;
                handleListStudents(cursoApi, watchPeriodo, watchInstitucion);
            }else if( watchInstitucion === "Virtual Ordinario Sierra" || watchInstitucion === "Virtual Ordinario Costa"){
                handleListStudents(watchCurso, watchPeriodo,watchInstitucion);
            }
            console.log("Curso:", watchCurso, "Periodo:", watchPeriodo, "Institución:", watchInstitucion);
        } else {
            setListStudents([]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [watchCurso, watchPeriodo]);
    return (
        <div className="bg-black min-h-screen p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto bg-[#212121] rounded-2xl shadow-lg p-6 sm:p-8">
            {/* Sección 1: Título */}
            <div className="text-center mb-8 border-b pb-4">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">FORMULARIO DE REGISTRO DE COMPROBANTE</h1>
                <p className="text-sm text-gray-500 mt-1">El formulario solo comprende los estudiantes de periodos actuales</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit, (err) => console.log("Errores de validación:", err))} noValidate>
                {/* Sección 2 */}
                <h2 className="text-xl font-bold text-indigo-700 mb-4">Seleccione la oferta:</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                    <Select label="Institución" name="institucion" register={register} error={errors.institucion}>
                        <option value="">-- Seleccione --</option>
                        <option>Colegio PCEI Rafael Galeth</option>
                        <option>Virtual Ordinario Sierra</option>
                        <option>Virtual Ordinario Costa</option>
                        <option>E-tolos</option>
                    </Select>
                    {watchInstitucion === 'Colegio PCEI Rafael Galeth' && (
                        <Select label="Periodo" name="periodo" register={register} error={errors.periodo} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {setWatchPeriodo(e.target.value);}}>
                            <option value="">-- Seleccione --</option>
                            {["SEP25FEB23", "FEB23JUN23", "AGO23ENE24", "FEB24JUN24", "SEP24ENE25", "FEB25JUL25", "AGO25ENE26", "ENE26JUN26"].map(p => <option key={p}>{p}</option>)}
                        </Select>
                    )}
                    {watchInstitucion === 'Virtual Ordinario Sierra' && (
                        <Select label="Periodo" name="periodo" register={register} error={errors.periodo} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {setWatchPeriodo(e.target.value);}}>
                            <option value="">-- Seleccione --</option>
                            {["SEP24JUL25", "SEP25JUL26"].map(p => <option key={p}>{p}</option>)}
                        </Select>
                    )}
                    {watchInstitucion === 'Virtual Ordinario Costa' && (
                        <Select label="Periodo" name="periodo" register={register} error={errors.periodo} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {setWatchPeriodo(e.target.value);}}>
                            <option value="">-- Seleccione --</option>
                            {["MAY24MAR25", "MAY25MAR26"].map((p: string) => <option key={p}>{p}</option>)}
                        </Select>
                    )}
                    <Select label="Curso" name="curso" register={register} error={errors.curso}>
                        <option value="">-- Seleccione un curso --</option>
                        {courses.map(c => <option key={c} value={c}>{c}</option>)}
                    </Select>
                    <Select label="Seleccione el estudiante" name="estudiante" register={register} error={errors.estudiante} disabled={!watchCurso || loadingStudents}>
                        {loadingStudents ? (
                            <option value="">...cargando</option>
                        ) : (
                            <>
                                <option value="">-- Seleccione un estudiante --</option>
                                {listStudents.map(student => (
                                    <option key={student} value={student}>{student}</option>
                                ))}
                            </>
                        )}
                    </Select>
                </div>
                
                {/* Sección 3 */}
                <h2 className="text-xl font-bold text-indigo-700 mb-4">Datos del comprobante</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                    <Select label="Seleccione el pago" name="tipoPago" register={register} error={errors.tipoPago}>
                        <option value="">-- Seleccione --</option>
                        {["MATRÍCULA", "MATRÍCULA + PENSIÓN 1", "PENSIÓN 1", "PENSIÓN 2", "PENSIÓN 3", "PENSIÓN 4", "PENSIÓN 5", "PENSIÓN 6", "PENSIÓN 7", "PENSIÓN 8", "PENSIÓN 9", "PENSIÓN 10"].map(pago => <option key={pago}>{pago}</option>)}
                    </Select>
                    <Input label="Número de comprobante" name="numeroComprobante" register={register} error={errors.numeroComprobante} />
                    <Input label="Valor" name="valor" type="text" placeholder="Ej: $50.00" register={register} error={errors.valor} />
                    <Input label="Fecha del comprobante" name="fechaComprobante" type="date" register={register} error={errors.fechaComprobante} />
                    <div className="md:col-span-2">
                        <Input label="Suba el comprobante" name="comprobanteArchivo" type="file" register={register} error={errors.comprobanteArchivo} />
                    </div>
                    <Select label="Seleccione el nombre de asesor" name="asesor" register={register} error={errors.asesor}>
                        <option value="">-- Seleccione un nombre de asesor --</option>
                        {asesorNames.map(asesor => <option key={asesor}>{asesor}</option>)}
                    </Select>
                    <div className="md:col-span-2">
                        <label htmlFor="observaciones" className="block text-sm font-bold text-gray-700 mb-1">Observaciones</label>
                        <textarea id="observaciones" {...register("observaciones")} rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
                    </div>
                    <div className="md:col-span-2">
                        <Input label="Descuento del estudinate" name="descuento" register={register} error={errors.descuento} />
                    </div>
                </div>

                {/* Sección 4 */}
                <h2 className="text-xl font-bold text-indigo-700 mb-4">Datos financieros</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                    <Input label="Número de factura (Opcional)" name="numeroFactura" register={register} error={errors.numeroFactura} />
                    <Select label="Tipo de cuenta (Opcional)" name="tipoCuentaBanco" register={register} error={errors.tipoCuentaBanco}>
                        <option value="">-- Seleccione un banco --</option>
                        {banks.map(b => <option key={b}>{b}</option>)}
                    </Select>
                    {watchBanco && (
                        <Select label="Seleccione el tipo de cuenta" name="cuentaEspecifica" register={register} error={errors.cuentaEspecifica}>
                            <option value="">-- Seleccione una cuenta --</option>
                            {accountsByBank[watchBanco as keyof typeof accountsByBank]?.map(account => (
                                <option key={account}>{account}</option>
                            ))}
                        </Select>
                    )}
                </div>

                {/* Botón de envío y mensajes de estado */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                    {formStatus && (
                        <div 
                            className={`p-4 mb-4 text-sm rounded-lg ${
                                    formStatus.type === 'success' 
                                        ? 'bg-green-100 text-green-800' 
                                        : formStatus.type === 'pending'
                                        ? 'bg-orange-100 text-orange-800'
                                        :'bg-red-100 text-red-800'
                                    }`}>
                            {formStatus.message}
                        </div>
                    )}
                    <button 
                        type="submit" 
                        className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 ease-in-out"
                        disabled={loadingStudents}
                    >
                        Registrar Comprobante
                    </button>
                </div>
            </form>
        </div>
        </div>
    );

}