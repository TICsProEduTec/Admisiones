import React from "react";
import TableSeguimiento from "@/components/tableSeguimiento/tableSeguimiento";
import { Navbar } from "@/components/navbar/page";

interface TablaSeguimientoProps {
    nameAs: string;
}

export default function TablaSeguimiento({ nameAs }: TablaSeguimientoProps) {
    return (

        <div>
            <TableSeguimiento nameA={nameAs}/>
        </div>
    );
}