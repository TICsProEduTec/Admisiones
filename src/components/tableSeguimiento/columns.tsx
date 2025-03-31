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
    let timeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    };
  
    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
  
    return timeLeft;
};


export const columns = (handleObservationChange: (observation: string, celular: string) => void): ColumnDef<Payment>[] => [ 
    {
        accessorKey: "nombreProspecto",
        header: "Nombre del Prospecto",
    },
    {
        accessorKey: "fechaIngreso",
        header: "Fecha de Ingreso",
    },
    {
        accessorKey: "oferta",
        header: "Oferta",
    },
    {
        accessorKey: "canalesDifusion",
        header: "Canales de Difusión",
    },
    {
        accessorKey: "numeroCedula",
        header: "Número de Cédula",
    },
    {
        accessorKey: "ciudad",
        header: "Ciudad",
    },
    {
        accessorKey: "celular",
        header: "Celular",
    },
    {
        accessorKey: "observacion",
        header: "Observación",
    },
    {
        accessorKey: "estado",
        header: "Estado",
        cell: ({ row }) => (
            <span className={`px-2 py-1 rounded ${getStatusClass(row.original.estado)}`}>
                {row.original.estado}
            </span>
        ),
    },
    {
        accessorKey: "formulario1",
        header:"F. Matricula",
        cell: ({ row }) => {
            const payment = row.original;
            const [isBlocked, setIsBlocked] = useState(false);
            const [timeLeft, setTimeLeft] = useState(
                calculateTimeLeft(new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000))
            );
    
            useEffect(() => {
                const timer = setInterval(() => {
                    const newTimeLeft = calculateTimeLeft(
                        new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000)
                    );
                    setTimeLeft(newTimeLeft);
                }, 1000);
    
                return () => clearInterval(timer); // Limpiar el temporizador al desmontar
            }, []);
            const isTimeUp = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;
            useEffect(() => {
                const fetchData = async () => {
                    const data = await getDataBloq(row.original.celular, "MATRICULADOS");
                    setIsBlocked(!!data);
                };
                fetchData();
            }, []);

            return (
                <a href={`https://forms.gle/cy1AoB6miWMFet418`} className={`${isTimeUp ? 'bloqueoM': isBlocked ? 'bloqueoM': 'habilitadoM'}`} target="_blank" rel="noopener noreferrer">
                    <button className="color-white"><FaIdCardAlt color="white" size={20}/></button>
                </a>
            );
            
        },
    },
    {
        accessorKey: "formulario2",
        header:"F. Pago",
        cell: ({ row }) => {
            const [isBlocked, setIsBlocked] = useState(false);
            const [isBlocked2, setIsBlocked2] = useState(false);
            const payment = row.original;
            const [timeLeft, setTimeLeft] = useState(
                calculateTimeLeft(new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000))
            );

            useEffect(() => {
                const timer = setInterval(() => {
                    const newTimeLeft = calculateTimeLeft(
                        new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000)
                    );
                    setTimeLeft(newTimeLeft);
                }, 1000);

                return () => clearInterval(timer); // Limpiar el temporizador al desmontar
            }, []);

            const isTimeUp = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;
            useEffect(() => {
                const fetchData = async () => {
                    const data = await getDataBloq(row.original.celular, "PAGOS");
                    const data2 = await getDataBloq(row.original.celular, "MATRICULADOS")
                    setIsBlocked(!!data);
                    setIsBlocked2(!!data2);
                };
                fetchData();
            }, []);
        
            return (
                <a href={`https://forms.gle/1cfapZdDBvXkFG8D6`} className={`${isTimeUp ? 'bloqueoP' : (isBlocked && isBlocked2) ? 'bloqueoP': isBlocked2 ? 'habilitadoP' : 'bloqueoP'}`} target="_blank" rel="noopener noreferrer"> 
                  <button><FaPiggyBank color="white" size={22}/></button>
                </a>
            );
        },
    },
    {
        id: "actions",
        cell: ({ row }) => {
        const payment = row.original
        const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000)));
        const [estado, setEstado] = useState('');
        useEffect(() => {
            const timer = setTimeout(() => {
                const newTimeLeft = calculateTimeLeft(
                    new Date(new Date(payment.fechaIngreso).getTime() + 7 * 24 * 60 * 60 * 1000)
                );
                setTimeLeft(newTimeLeft);
                
                // Si el tiempo restante llega a cero, cambiar el estado a "PERDIDO"
                if (
                    newTimeLeft.days === 0 &&
                    newTimeLeft.hours === 0 &&
                    newTimeLeft.minutes === 0 &&
                    newTimeLeft.seconds === 0 &&
                    estado !== "PERDIDO"
                ) {
                    setEstado("PERDIDO");
                }
            }, 1000);

            return () => clearTimeout(timer);
        }, [timeLeft,estado]);

        useEffect(() => {
            if(estado === "PERDIDO"){
                updateEstadoToPerdido(payment.celular, "PERDIDO");
            }
        }, [estado])
        const updateEstadoToPerdido = async (celular: string, estado: string) => {
            try {
                // Llama a tu función para actualizar el estado en la base de datos
                await serveFns.cambioEstadoAutomatico(celular, estado);
            } catch (error) {
                console.error("Error al actualizar el estado:", error);
            }
        };

        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-white shadow-lg rounded-md p-4">
                    <DropdownMenuLabel className="flex justify-center items-center text-center font-bold ">Caduca en:</DropdownMenuLabel>
                    <DropdownMenuItem className="cursor-default text-center">
                            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
                    </DropdownMenuItem>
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
]


   /*
        {
            id: "actions",
            cell: ({ row }) => {
            const payment = row.original
        
            return (
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem
                    onClick={() => navigator.clipboard.writeText(payment.id)}
                    >
                    Copy payment ID
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>View customer</DropdownMenuItem>
                    <DropdownMenuItem>View payment details</DropdownMenuItem>
                </DropdownMenuContent>
                </DropdownMenu>
            )
            },
        },
         {
        accessorKey: "amount",
        header: () => <div className="text-right">Amount</div>,
        cell: ({ row }) => {
        const amount = parseFloat(row.getValue("amount"))
        const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(amount)

        return <div className="text-right font-medium">{formatted}</div>
        },
    },
      */