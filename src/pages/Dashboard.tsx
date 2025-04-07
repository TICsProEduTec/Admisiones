import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import BusquedaProspecto from "./BusquedaProspecto";
import SeguimientoProspecto from "./SeguimientoProspecto";
import { useLocation } from "react-router-dom";
import * as serveFns from "@/server/gas";

export default function Dashboard() {
    const location = useLocation();
    const {username} = location.state || {}; 
    const [nameUser, setNameUser] = useState("");
    const [currentContent, setCurrentContent] = useState("");  
    const handleCurrentContent = (content: string) => {
        setCurrentContent(content);
    };
    useEffect(() => {
        serveFns.getNameAsesor(username)
            .then(response => {
                if(response !== "FALSE"){
                    setNameUser(response);
                }
            })
            .catch(error => {
                console.log(error);
            });
    }
    , [username]);
    return (
        <div className="app-container">
            <nav className=" bg-gradient-to-b from-violet-950 to-black-400">
                <div className="flex justify-center items-center h-20"> 
                    <h2 className="text-white font-bold border-b-4">{nameUser}</h2>
                </div>
                <ul className="nav-links">
                    <li>
                        <Link to="" className={location.pathname === "/busquedaprospecto" ? "active" : ""} onClick={() => handleCurrentContent("BusquedaProspecto")}>Búsqueda Prospecto</Link>
                    </li>
                    <li>
                        <Link to="" className={location.pathname === "/seguimientoprospectos" ? "active" : ""} onClick={() => handleCurrentContent("SeguimientoProspecto")}>Seguimiento</Link>
                    </li>
                </ul>
                <div className="flex justify-center items-center ">
                    <div className="bg-white rounded-xl w-4/5">
                        <h6 className="text-violet-950 text-center font-bold">ProEduTec</h6>
                    </div>
                </div>
            </nav>
            <div className="content bg-white">
                {currentContent === "BusquedaProspecto" && <BusquedaProspecto nameAsesor={nameUser} />}
                {currentContent === "SeguimientoProspecto" && <SeguimientoProspecto nameAsesor={nameUser}/>}
            </div>
        </div>
    );
}