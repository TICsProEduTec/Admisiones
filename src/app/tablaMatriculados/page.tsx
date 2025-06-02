import React from "react";
import { Navbar } from "@/components/navbar/page";
import TableMatriculados from "@/components/tableMatriculados/tableMatriculados";

interface TablaMatriculadosProps {
    nameAs: string;
}

export default function TablaMatriculados({ nameAs }: TablaMatriculadosProps) {
    return (

        <div>
            <TableMatriculados nameA={nameAs}/>
        </div>
    );
}