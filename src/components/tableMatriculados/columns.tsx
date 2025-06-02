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
    marcaTempporal: string,
    oferta: string,  
    nombrEstudiante: string,   
    numeroCedula: string,
    curso: string,
    genero:string,
    nacionalidad:string,
    ciudad:string,
    direccion:string,
    nombrePadres:string,
    cedulaPadres:string,
    celularEstudiante:string,
    correo:string,
    parentesco:string,
    celularPadres:string,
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


export const columns = (
    handleSendCertificado:(numeroCedula:string) => void,handleSendCredenciales:(numeroCedula:string) => void 
): ColumnDef<Payment>[] => {
    
    return [
        {accessorKey: "marcaTempporal", header: "Fechas de Ingreso"},
        {accessorKey: "oferta", header: "Oferta"},
        {accessorKey: "nombrEstudiante", header: "Nombre del Estudiante"},
        {accessorKey: "numeroCedula", header: "# de Cédula"},
        {accessorKey: "curso", header: "Curso"},
        {accessorKey: "genero", header: "Género"},
        {accessorKey: "nacionalidad",header: "Nacionalidad"},
        {accessorKey: "ciudad",header: "Ciudad"},
        {accessorKey: "direccion",header: "Dirección"},
        {accessorKey: "nombrePadres",header: "Nombre del Representante"},
        {accessorKey: "cedulaPadres",header: "# de Cédula"},
        {accessorKey: "celularEstudiante",header: "Celular del Estudiante"},
        {accessorKey: "correo",header: "Correo"},
        {accessorKey: "parentesco",header: "Parentesco"},
        {accessorKey: "celularPadres",header: "Celular del Representante"},
        {
            id: "actions",
            cell: ({ row }) => {
                const payment = row.original;

               
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-white shadow-lg rounded-md p-4 text-black">
                            <DropdownMenuLabel className="flex justify-center items-center text-center font-bold mb-2">Estamos actualizando el sistema.</DropdownMenuLabel>
                            {/*
                                <DropdownMenuLabel className="flex justify-center items-center text-center font-bold mb-2">Acciones</DropdownMenuLabel>
                                <DropdownMenuItem
                                    className="cursor-pointer flex items-center mb-2"
                                    onClick={() => handleSendCertificado(payment.numeroCedula)}
                                >
                                    Enviar certificado de matrícula
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    className="cursor-pointer flex items-center mb-2"
                                    onClick={() => handleSendCredenciales(payment.numeroCedula)}
                                >
                                    Enviar credenciales por correo
                                </DropdownMenuItem>
                            */}
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];
}