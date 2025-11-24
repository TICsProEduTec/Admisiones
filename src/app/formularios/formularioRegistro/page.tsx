import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { prospectSchema, ProspectFormData } from './types/prospectFormSchema';
import { useLocation } from 'react-router-dom';
import * as serverFns from '@/server/gas';

// --- Listas de opciones para los 'select' ---
const ofertas = ["INTENSIVO VIRTUAL", "ORDINARIO FORMAL COSTA", "ORDINARIO FORMAL SIERRA"];
const canales = ["TIKTOK", "FACEBOOK", "BD-COLEGIO", "REFERIDO", "TRABAJO DE CAMPO", "WHATSAPP", "REDES PERSONALES", "SIN DATOS"];
const ciudades = ["QUITO", "GUAYAQUIL", "CUENCA", "STO DOMINGO", "MACHALA", "MANTA", "LOJA", "AMBATO", "ESMERALDAS", "DURÁN", "BABAHOYO", "PORTOVIEJO", "IBARRA", "RIOBAMBA", "SALINAS", "QUEVEDO", "TENA", "ZAMORA", "ORELLANA", "SIN DATOS", "OTRO"];
const cursos = ["OCTAVO DE BÁSICA", "NOVENO DE BÁSICA", "DÉCIMO DE BÁSICA", "PRIMERO DE BACHILLERATO", "SEGUNDO DE BACHILLERATO", "TERCERO DE BACHILLERATO"];
const asesoras = ["PATTY CORDOVA", "MARIA JOSE", "C.A. CUENCA", "C.A. STO DOMINGO", "C.A. QUITO-TUMBACO", "C.A. IBARRA", "C.A. LOJA", "C.A. GUAYAQUIL", "C.A. LOS RIOS - MANABÍ", "C.A. RUMIÑAHUI", "PRUEBA", "KAROL PUGACHI", "KAREN PUGACHI", "BEATRIZ PARRA", "CARLOS SANCHEZ", "ANDREA PALOMINO", "SHIRLEY VALENCIA","LUIS CAICEDO", "DARWIN SANXHEZ"];
// --- Componente principal del formulario ---
const FormularioRegistro: React.FC = () => {
    const location = useLocation();
    const numeroCelular = location.state?.numeroCelular;
    const [formStatus, setFormStatus] = useState<{ message: string; type: 'success' | 'pending' | 'error' } | null>(null);

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProspectFormData>({
        resolver: zodResolver(prospectSchema),
    });

    const onSubmit: SubmitHandler<ProspectFormData> = async (data) => {
        setFormStatus({message:'Enviando información...', type: 'pending'});
        console.log("Datos del prospecto:", data);
        try {
            await serverFns.sendDataFormRegistroP(data);
            setFormStatus({message: '¡Comprobante registrado con éxito!', type: 'success'});
            reset();
        } catch (error) {
            setFormStatus({message: 'Error al registrar el comprobante', type: 'error'});
        }
    };

    return (
        <div className="bg-black min-h-screen font-sans p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl mx-auto bg-[#212121] rounded-xl shadow-lg p-6 sm:p-8">
            
            {/* Sección 1: Título */}
            <div className="text-center mb-8">
                <h1 className="text-2xl sm:text-4xl font-bold text-white">FORMULARIO DE REGISTRO DE PROSPECTOS</h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                
                {/* Sección 2 */}
                <h2 className="text-xl font-semibold text-white mb-6 border-b pb-3">Seleccione y registre lo siguiente</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">

                    {/* Campo Oferta */}
                    <div className="mb-4">
                        <label htmlFor="oferta" className="block text-sm font-medium text-white">Oferta <span className="text-red-500">*</span></label>
                        <select id="oferta" {...register("oferta")} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.oferta ? 'border-red-500' : 'border-gray-300'}`}>
                            <option value="">-- Seleccione una oferta --</option>
                            {ofertas.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                        {errors.oferta && <p className="mt-1 text-xs text-red-500">{errors.oferta.message}</p>}
                    </div>

                    {/* Campo Nombre Completo */}
                    <div className="mb-4 lg:col-span-2">
                        <label htmlFor="nombreCompleto" className="block text-sm font-medium text-white">Nombre completo del prospecto <span className="text-red-500">*</span></label>
                        <input id="nombreCompleto" type="text" {...register("nombreCompleto")} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.nombreCompleto ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.nombreCompleto && <p className="mt-1 text-xs text-red-500">{errors.nombreCompleto.message}</p>}
                    </div>
                    
                    {/* Campo Canal de Difusión */}
                    <div className="mb-4">
                        <label htmlFor="canalDifusion" className="block text-sm font-medium text-white">Canal de difusión <span className="text-red-500">*</span></label>
                        <select id="canalDifusion" {...register("canalDifusion")} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.canalDifusion ? 'border-red-500' : 'border-gray-300'}`}>
                            <option value="">-- Seleccione un canal --</option>
                            {canales.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {errors.canalDifusion && <p className="mt-1 text-xs text-red-500">{errors.canalDifusion.message}</p>}
                    </div>

                    {/* Campo Número de Cédula */}
                    <div className="mb-4">
                        <label htmlFor="numeroCedula" className="block text-sm font-medium text-white">Número de cédula</label>
                        <input id="numeroCedula" type="text" {...register("numeroCedula")} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.numeroCedula ? 'border-red-500' : 'border-gray-300'}`} />
                    </div>
                    
                    {/* Campo Ciudad */}
                    <div className="mb-4">
                        <label htmlFor="ciudad" className="block text-sm font-medium text-white">Ciudad</label>
                        <select id="ciudad" {...register("ciudad")} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.ciudad ? 'border-red-500' : 'border-gray-300'}`}>
                            <option value="">-- Seleccione una ciudad --</option>
                            {ciudades.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    {/* Campo Número de Celular */}
                    <div className="mb-4">
                        <label htmlFor="numeroCelular" className="block text-sm font-medium text-white">Número de celular <span className="text-red-500">*</span></label>
                        <input id="numeroCelular" type="tel" {...register("numeroCelular")} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.numeroCelular ? 'border-red-500' : 'border-gray-300'}`}  defaultValue={numeroCelular}/>
                        {errors.numeroCelular && <p className="mt-1 text-xs text-red-500">{errors.numeroCelular.message}</p>}
                    </div>

                    {/* Campo Curso */}
                    <div className="mb-4">
                        <label htmlFor="curso" className="block text-sm font-medium text-white">Curso <span className="text-red-500">*</span></label>
                        <select id="curso" {...register("curso")} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.curso ? 'border-red-500' : 'border-gray-300'}`}>
                            <option value="">-- Seleccione un curso --</option>
                            {cursos.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {errors.curso && <p className="mt-1 text-xs text-red-500">{errors.curso.message}</p>}
                    </div>

                    {/* Campo Asesora */}
                    <div className="mb-4 lg:col-span-2">
                        <label htmlFor="nombreAsesora" className="block text-sm font-medium text-white">Seleccione su nombre como asesora <span className="text-red-500">*</span></label>
                        <select id="nombreAsesora" {...register("nombreAsesora")} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.nombreAsesora ? 'border-red-500' : 'border-gray-300'}`}>
                            <option value="">-- Seleccione su nombre --</option>
                            {asesoras.map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                        {errors.nombreAsesora && <p className="mt-1 text-xs text-red-500">{errors.nombreAsesora.message}</p>}
                    </div>
                </div>

                {/* Botón de envío y mensajes de estado */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                    {formStatus && (
                        <div className={`p-4 mb-4 text-sm rounded-lg ${formStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {formStatus.message}
                        </div>
                    )}
                    <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 ease-in-out disabled:bg-gray-400">
                        {isSubmitting ? 'Registrando...' : 'Registrar Prospecto'}
                    </button>
                </div>
            </form>
        </div>
        </div>
    );
};

export default FormularioRegistro;
