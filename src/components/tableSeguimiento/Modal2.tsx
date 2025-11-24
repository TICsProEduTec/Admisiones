import React,  { Dispatch, SetStateAction } from "react";

interface ModalProps{
    openModal2: boolean;
    onClose: () => void;
    nameP: string;
    setNameP: Dispatch<SetStateAction<string | null>>;
    ofertaP:string;
    setOfertaP:Dispatch<SetStateAction<string | null>>;
    canalesDifusionP: string;
    setCanalesDifusionP: Dispatch<SetStateAction<string | null>>;
    numeroCedulaP: string;
    setNumeroCedulaP:Dispatch<SetStateAction<string | null>>;
    ciudadP:string;
    setCiudad: Dispatch<SetStateAction<string | null>>;
    numCelular:string;
    nivelInteresP:string;
    setNivelInteresP: Dispatch<SetStateAction<string | null>>;
    handleChangedData: (nombreProspecto: string, oferta: string, canalesDifusion: string, numeroCedula: string, ciudad: string, celular:string, nivelInteres:string) => void;
}
//
const listOferta = ["ORDINARIO FORMAL COSTA", "ORDINARIO FORMAL SIERRA", "INTENSIVO VIRTUAL"];
const canales = ["TIKTOK", "FACEBOOK", "BD-COLEGIO", "REFERIDO", "TRABAJO DE CAMPO", "WHATSAPP", "REDES PERSONALES", "SIN DATOS"];
const listCursos = ["OCTAVO DE BÁSICA", "NOVENO DE BÁSICA", "DÉCIMO DE BÁSICA", "PRIMERO DE BACHILLERATO", "SEGUNDO DE BACHILLERATO", "TERCERO DE BACHILLERATO"];
const listNivelInteres = ["alto", "medio", "bajo"];

//
const ModalCambioDatosP: React.FC<ModalProps> = ({openModal2, onClose,nameP,setNameP, ofertaP, setOfertaP,canalesDifusionP, setCanalesDifusionP, numeroCedulaP, setNumeroCedulaP,ciudadP, setCiudad, numCelular,nivelInteresP,setNivelInteresP,handleChangedData}) => {
    return(
        <div style={{display: openModal2 ? 'flex' : 'none'}}>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center ">
                <div className="bg-white p-6 rounded shadow-lg w-auto">
                    <button className="absolute top-2 right-2" onClick={onClose}>
                        X
                    </button>
                    <div>
                        <h2 className="text-lg font-bold text-center">Cambiar datos del prospecto: <br/>{numCelular}</h2>
                        <p className="text-sm mt-2 text-gray-500">Ingrese los nuevos datos</p>
                        <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleChangedData(nameP, ofertaP, canalesDifusionP, numeroCedulaP, ciudadP, numCelular,nivelInteresP);
                        }}
                        >
                            <div className="mb-4">
                                <label htmlFor="" className="block text-sm font-medium">Nombre del prospecto</label>
                                <textarea
                                    className="mt-1 block w-full px-3 py-2"
                                    value={nameP || ""}
                                    onChange={(e) => setNameP(e.target.value)}
                                />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="" className="block text-sm font-medium">Oferta</label>
                                <select value={ofertaP} className="mt-1 block w-full px-3 py-2" onChange={e => setOfertaP(e.target.value)}>
                                    <option key={ofertaP} value={ofertaP}>{ofertaP}</option>
                                    {listOferta
                                        .filter(o => o !== ofertaP)
                                        .map(o => 
                                            <option key={o} value={o}>{o}</option>
                                        )
                                    }
                                </select>
                            </div>
                            <div className="mb-4">
                                <label htmlFor="" className="block text-sm font-medium">Canales de difusión</label>
                                <select name="" className="mt-1 block w-full px-3 py-2" onChange={e => setCanalesDifusionP(e.target.value)}>
                                    <option value={canalesDifusionP}>{canalesDifusionP}</option>
                                    {canales
                                        .filter(o => o !== canalesDifusionP)
                                        .map(o => 
                                            <option key={o} value={o}>{o}</option>
                                        )
                                    }
                                </select>
                            </div>
                            <div className="mb-4">
                                <label htmlFor="" className="block text-sm font-medium">Número de cédula</label>
                                <input type="text" className="mt-1 block w-full px-3 py-2" value={numeroCedulaP} onChange={e => setNumeroCedulaP(e.target.value)}/>
                            </div>
                            <div className="mb-4">
                                <label htmlFor="" className="block text-sm font-medium">Ciudad</label>
                                <input type="text" className="mt-1 block w-full px-3 py-2" value={ciudadP} onChange={e => setCiudad(e.target.value)}/>
                            </div>
                            <div className="mb-4">
                                <label htmlFor="" className="block text-sm font-medium">Nivel de Interes</label>
                                <select name="" className="mt-1 block w-full px-3 py-2" onChange={e => setNivelInteresP(e.target.value)}>
                                    <option value={nivelInteresP}>{nivelInteresP}</option>
                                    {listNivelInteres
                                        .filter(o => o !== nivelInteresP)
                                        .map(o => 
                                            <option key={o} value={o}>{o}</option>
                                        )
                                    }
                                </select>
                            </div>
                            <div className="mt-4 flex justify-end">
                                <button
                                type="button"
                                className="bg-gray-500 text-white py-2 px-4 rounded mr-2"
                                onClick={onClose}
                                >
                                Cancelar
                                </button>
                                <button
                                type="submit"
                                className="bg-blue-500 text-white py-2 px-4 rounded"
                                >
                                Guardar
                                </button>
                        </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalCambioDatosP;
