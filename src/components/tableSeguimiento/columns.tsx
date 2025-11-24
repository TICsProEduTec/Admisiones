"use client"

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { ColumnDef } from "@tanstack/react-table"
import { Button } from "../ui/button"
import { MoreHorizontal } from "lucide-react"
import { FaIdCardAlt } from "react-icons/fa";
import { FaPiggyBank } from "react-icons/fa";
import * as serveFns from "@/server/gas";
import { useEffect, useState } from "react";
import FormularioPCEI from "@/app/formularios/formularioMatriculas/PCEI/page"
import { FaSyncAlt } from "react-icons/fa";

export type Payment = {
    nombreProspecto: string
    fechaIngreso: string
    oferta: string
    canalesDifusion: string
    numeroCedula: string
    ciudad: string
    celular: string
    observacion: string
    nivelInteres: string
    estado: string
    formulario1: string
    formulario2: string
}
const getDataBloq = async (num:string, nameSheet:string) => {
    try {
        const data = await serveFns.getNamesMatriculados(num,nameSheet);
        return data;
    } catch (error) {
        console.log(error);
        return null;
    }
}
//const namesMatriz=["PATTY CORDOVA","NICOLE PIN","MARIA JOSE", "C.A. STO DOMINGO", "C.A. GUAYAQUIL", "PRUEBA", "MARCO VIVAR","FINANCIERO", "KAREN POGACHI", "KAROL POGACHI", "GENESIS RAMIREZ"]
const namesMatriz=["C.A. CUENCA", "C.A. LAGO AGRIO", "C.A. QUITO-TUMBACO", "C.A. IBARRA", "C.A. LOJA", "C.A. LOS RIOS - MANABÍ"];
const getStatusClass = (status: string) => {
    switch (status) {
        case "PENDIENTE":
          return "bg-[#ffbd59] text-white rounded-lg text-center";
        case "MATRICULADO":
          return "bg-green-500 text-white text-center";
        case "PERDIDO":
          return "bg-red-500 text-white text-center";
        case "VALIDANDO PAGO":
          return "bg-blue-400 text-white text-center";
        default:
          return "bg-gray-500 text-white text-center";
    }
}
const calculateTimeLeft = (targetDate: Date) => {
    const difference = +targetDate - +new Date();
    return {
        total: Math.max(difference, 0), // Si es negativo, lo limitamos a 0
        days: Math.max(Math.floor(difference / (1000 * 60 * 60 * 24)), 0),
        hours: Math.max(Math.floor((difference / (1000 * 60 * 60)) % 24), 0),
        minutes: Math.max(Math.floor((difference / 1000 / 60) % 60), 0),
        seconds: Math.max(Math.floor((difference / 1000) % 60), 0),
    };
};
const updateEstadoToPerdido = async (celular: string, estado: string) => {
    try {
        console.log("Se cambió el estado a: " , estado);
        await serveFns.cambioEstadoPerdido(celular, estado);
    } catch (error) {
        console.error("Error al actualizar el estado:", error);
    }
};

export const columns = (
        handleObservationChange: (observation: string, celular: string) => void, 
        blockedData: { matriculados: Set<string>; pagos: Set<string> }, 
        selectedOferta:string, 
        nameA:string,
        navigate,
        handleDataChange: (nombreProspecto: string, oferta: string, canalesDifusion: string, numeroCedula: string, ciudad: string, celular:string, nivelInteres:string) => void,
        handleNotificacionE_A: (text: string) => void,
        reloadBlockedData,
        ): ColumnDef<Payment>[] => {
    if(!blockedData){
        return [];
    }
   
    const handleButtonNavigate = (path: string, numeroCelular: string): void => {
        navigate(path, { state: { numeroCelular } });
    };
    let url;
    if(selectedOferta == "INTENSIVO VIRTUAL"){
        url="/formulariopcei";
    }else{
        url="/formulariocosta";
    }
    const handleClickVerificacion = async (numeroCedula: string): Promise<boolean> => {
        try {
            return await serveFns.verificarCedulaYRegistrar(numeroCedula, nameA);
        } catch (error) {
            console.error(error);
            return false;
        }
    }
    const handleClickVerificacionSierra = async (numeroCedula: string): Promise<boolean> => {
        try {
            return await serveFns.verificarCedulaYRegistrarSierra(numeroCedula, nameA);
        } catch (error) {
            console.error(error);
            return false;
        }
    }
    return [
        {accessorKey: "nombreProspecto", header: "Nombre del Prospecto"},
        {accessorKey: "fechaIngreso", header: "Fecha de Ingreso"},
        {accessorKey: "oferta", header: "Oferta"},
        {accessorKey: "canalesDifusion", header: "Canales de Difusión"},
        {accessorKey: "numeroCedula", header: "Número de Cédula"},
        {accessorKey: "ciudad", header: "Ciudad"},
        {accessorKey: "celular",header: "Celular"},
        {accessorKey: "observacion",header: "Observación"},
        {
            accessorKey: "nivelInteres",
            header: "Nivel Interes",
            cell: ({ row }) => {
                const nivel = row.original.nivelInteres?.toLowerCase();
                let color = "bg-gray-400";
                if (nivel === "alto") color = "bg-green-500";
                else if (nivel == "medio") color = "bg-yellow-400";
                else if (nivel == "bajo") color = "bg-red-500";
                return (
                <div className="flex justify-center items-center">
                    <span
                    className={`inline-block w-4 h-4 rounded-full ${color}`}
                    title={row.original.nivelInteres}
                    ></span>
                </div>
                );
            },
        },
        {
            accessorKey: "estado",
            header: "Estado",
            cell: ({ row }) => (
                <span className={`px-2 py-1 rounded ${getStatusClass(row.original.estado)} text-white`}>
                    {row.original.estado}
                </span>
            ),
        },
        {
            accessorKey: "formulario1",
            header:"F. Matricula",
            cell: ({ row }) => {
                const numeroCedula = row.original.numeroCedula;
                var isBlocked = blockedData.matriculados.has(String(row.original.celular));
                if(row.original.estado === "PERDIDO"){
                    isBlocked = true;
                }
                const [verificando, setVerificando] = useState('');
                if(verificando === "success"){
                    isBlocked=true;
                }

                {/*}
                // Handler asíncrono para el click
                const handleClick = async (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
                    e.preventDefault();
                    const verificado = await handleClickVerificacion(numeroCedula);
                    if (verificado == false) {
                        //window.open(url, "_blank");
                        //<FormularioPCEI />
                    }
                    // Si verificado es true, NO hace nada (bloquea el acceso)
                };
                    
                */}
                return (
                    <a
                        className={isBlocked ? `bloqueoM` : "habilitadoM"} 
                        onClick={async e => {
                            e.preventDefault();
                            setVerificando("cargando")
                            let comprobacion;
                            if(row.original.oferta === "INTENSIVO VIRTUAL"){
                                comprobacion = await handleClickVerificacion(numeroCedula);
                            }  else if(row.original.oferta === "ORDINARIO FORMAL SIERRA"){
                                comprobacion = await handleClickVerificacionSierra(numeroCedula);
                            }
                            if (comprobacion) {
                                setVerificando('success')
                                handleNotificacionE_A("matriculado");
                                reloadBlockedData();
                            }else{
                                setVerificando('success')
                                handleButtonNavigate(url, row.original.celular);
                            }
                        }}
                    >
                        <button className="color-white">
                            {(verificando==="cargando") ?
                                    <FaSyncAlt />:
                                (verificando==="success" || verificando === "") ?
                                    <FaIdCardAlt color="white" size={20} />:
                                null
                            }
                        </button>
                    </a>
                );
            },
        },
        {
            accessorKey: "formulario2",
            header:"F. Pago",
            cell: ({ row }) => {
                var isBlocked2 = blockedData.pagos.has(String(row.original.celular));
                var isBlocked = blockedData.matriculados.has(String(row.original.celular));

                if(row.original.estado === "PERDIDO"){
                    isBlocked = false;
                    isBlocked2 = false;
                }else if(row.original.estado === "VALIDANDO PAGO"){
                    isBlocked = blockedData.matriculados.has(String(row.original.celular));
                    isBlocked2 = blockedData.pagos.has(String(row.original.celular));
                    if(isBlocked && isBlocked2){
                        updateEstadoToPerdido(row.original.celular, "MATRICULADO")
                    }else if(isBlocked){
                        isBlocked2=true
                    }
                }

                return (
                    <a 
                        className={isBlocked2 && isBlocked ? `bloqueoP` : isBlocked ? "habilitadoP": "bloqueoP"} 
                        onClick={e => {
                            e.preventDefault();
                            handleButtonNavigate('/formulariopagos', row.original.celular);
                        }}
                    >
                        <button>
                            <FaPiggyBank color="white" size={22} />
                        </button>
                    </a>
                );
            },
        },
        {
            id: "actions",
            cell: ({ row }) => {
                //const verificacion = namesMatriz.includes(nameA);
                const verificacion = namesMatriz.includes(String(nameA));
                const payment = row.original
                const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000)));
                if(verificacion === true && selectedOferta !== "ORDINARIO FORMAL COSTA"){
                    const [estado, setEstado] = useState(timeLeft.total <= 0 ? "PERDIDO" : payment.estado);
                    useEffect(() => {
                        if (estado === "PERDIDO") return; // Si ya está perdido, no iniciar el temporizador.
                    
                        const timer = setInterval(() => {
                            const newTimeLeft = calculateTimeLeft(
                                new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000)
                            );
                    
                            setTimeLeft(newTimeLeft);
                            if (newTimeLeft.days <= 0 && newTimeLeft.hours <= 0 && newTimeLeft.minutes <= 0 && newTimeLeft.seconds <= 0 && newTimeLeft.seconds <= 0) {
                                clearInterval(timer);
                                setEstado("PERDIDO");
                            }
                        }, 1000);
                    
                        return () => clearInterval(timer);
                    }, [estado]);
                    
                    useEffect(() => {
                        if (estado === "PERDIDO" && payment.estado === "PENDIENTE") {
                            console.log(payment.celular) 
                            updateEstadoToPerdido(payment.celular, estado);
                        }
                    }, [estado]);
                }
            
            
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent 
                        align="end" 
                        className="bg-white shadow-lg rounded-md p-4 text-black z-10" 
                    >
                        {verificacion === true ? (
                            <>
                                <DropdownMenuLabel className="flex justify-center items-center text-center font-bold ">Caduca en:</DropdownMenuLabel>
                                <DropdownMenuItem className="cursor-default text-center">
                                    {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
                                </DropdownMenuItem>
                            </>
                        ) : null}
                        <DropdownMenuLabel className="flex justify-center items-center text-center font-bold ">Acciones</DropdownMenuLabel>
                            <DropdownMenuItem
                                onClick={() => handleObservationChange(payment.observacion, payment.celular)}
                                className="cursor-pointer"
                            >
                                Cambiar observación
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={() => handleDataChange(payment.nombreProspecto, payment.oferta, payment.canalesDifusion, payment.numeroCedula, payment.ciudad, payment.celular, payment.nivelInteres )}
                                className="cursor-pointer"
                            >
                                Cambiar datos
                            </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
            },
        },
    ];
}