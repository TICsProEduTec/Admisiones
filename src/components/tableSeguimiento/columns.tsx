"use client"

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { ColumnDef } from "@tanstack/react-table"
import { Button } from "../ui/button"
import { MoreHorizontal } from "lucide-react"
import { FaIdCardAlt } from "react-icons/fa";
import { FaPiggyBank } from "react-icons/fa";
import * as serveFns from "@/server/gas";
import { useEffect, useState } from "react"
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
    nombreProspecto: string
    fechaIngreso: string
    oferta: string
    canalesDifusion: string
    numeroCedula: string
    ciudad: string
    celular: string
    observacion: string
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

const getStatusClass = (status: string) => {
    switch (status) {
        case "PENDIENTE":
          return "bg-[#ffbd59] text-white rounded-lg";
        case "MATRICULADO":
          return "bg-green-500 text-white";
        case "PERDIDO":
          return "bg-red-500 text-white";
        default:
          return "bg-gray-500 text-white";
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


export const columns = (handleObservationChange: (observation: string, celular: string) => void, blockedData: { matriculados: Set<string>; pagos: Set<string> }, selectedOferta, nameA:string): ColumnDef<Payment>[] => {
    if(!blockedData){
        return [];
    }
    let url;
    if(selectedOferta == "INTENSIVO VIRTUAL"){
        url="https://forms.gle/eQmtX2AWem7EYN1g9";
    }else{
        url="https://forms.gle/cy1AoB6miWMFet418";
    }
    const handleClickVerificacion = async (numeroCedula: string): Promise<boolean> => {
        try {
            return await serveFns.verificarCedulaYRegistrar(numeroCedula, nameA);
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

                // Handler asíncrono para el click
                const handleClick = async (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
                    e.preventDefault();
                    const verificado = await handleClickVerificacion(numeroCedula);
                    if (verificado == false) {
                        window.open(url, "_blank");
                    }
                    // Si verificado es true, NO hace nada (bloquea el acceso)
                };

                return (
                    <a 
                        href={url}
                        className={isBlocked ? `bloqueoM` : "habilitadoM"} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={handleClick}>
                        <button className="color-white">
                            <FaIdCardAlt color="white" size={20} />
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
                }else if(row.original.estado === "PENDIENTE"){
                    isBlocked2 = blockedData.pagos.has(String(row.original.celular));
                    isBlocked = blockedData.matriculados.has(String(row.original.celular));
                    if(isBlocked && isBlocked2 && row.original.estado === "PENDIENTE"){
                        updateEstadoToPerdido(row.original.celular, "MATRICULADO")
                    }
                }

                return (
                    <a href="https://forms.gle/1cfapZdDBvXkFG8D6" className={isBlocked2 && isBlocked ? `bloqueoP` : isBlocked ? "habilitadoP": "bloqueoP"} target="_blank" rel="noopener noreferrer">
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
            const payment = row.original
            /*
                const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000)));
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
            */
            
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-white shadow-lg rounded-md p-4 text-black">
                        {/*<DropdownMenuLabel className="flex justify-center items-center text-center font-bold ">Caduca en:</DropdownMenuLabel><DropdownMenuItem className="cursor-default text-center">{timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s</DropdownMenuItem>*/}
                        <DropdownMenuLabel className="flex justify-center items-center text-center font-bold ">Acciones</DropdownMenuLabel>
                        <DropdownMenuItem
                        onClick={() => handleObservationChange(payment.observacion, payment.celular)}
                        className="cursor-pointer"
                        >
                            Cambiar observación
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
            },
        },
    ];
}