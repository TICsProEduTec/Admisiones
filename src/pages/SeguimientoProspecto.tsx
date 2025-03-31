import React from "react";
import TablaSeguimiento from "@/app/tablaSeguimiento/page";

interface SeguimientoProspectoProps {
    nameAsesor: string;
}

const SeguimientoProspecto: React.FC<SeguimientoProspectoProps> = ({ nameAsesor }) => {
    return (
        <div>
        <TablaSeguimiento nameAs={nameAsesor}/>
        </div>
    );
};

export default SeguimientoProspecto;