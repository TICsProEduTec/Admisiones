import React from "react";
import BusquedaPros from "../app/busquedaP/page";

interface BusquedaProspectoProps{
    nameAsesor:string;
}

const BusquedaProspecto: React.FC<BusquedaProspectoProps> = ({nameAsesor}) => {
    return (
        <div>
            <BusquedaPros nameAs={nameAsesor} />
        </div>
    )
};

export default BusquedaProspecto;