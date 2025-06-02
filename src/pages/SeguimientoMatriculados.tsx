import React from "react";
import TablaMatriculados from "@/app/tablaMatriculados/page";

interface SeguimientoMatriculadosProps {
    nameAsesor: string;
}

const SeguimientoMatriculados: React.FC<SeguimientoMatriculadosProps> = ({ nameAsesor }) => {
    return (
        <div>
        <TablaMatriculados nameAs={nameAsesor}/>
        </div>
    );
};

export default SeguimientoMatriculados;