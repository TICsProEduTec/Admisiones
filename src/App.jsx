// App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SeguimientoProspecto from "./pages/SeguimientoProspecto";
import BusquedaProspecto from "./pages/BusquedaProspecto";
import Dashboard from "./pages/Dashboard";
import SeguimientoMatriculados from "./pages/SeguimientoMatriculados";
import FormularioPagos from "./app/formularios/formalarioPagos/page";
import FormularioRegistro from "./app/formularios/formularioRegistro/page";
import FormularioCosta from "./app/formularios/formularioMatriculas/COSTA/page";
import FormularioPCEI from "./app/formularios/formularioMatriculas/PCEI/page";
import FormularioSierra from "./app/formularios/formularioMatriculas/SIERRA/page";

function App() {
  return (
    <Router>
      <Routes>
        {/*<Route path="/" element={<Home/>}/>*/}
        <Route path="/" element={<Login/>}/>
        <Route path="/busquedaprospecto" element={<BusquedaProspecto/>}/>
        <Route path="/seguimientoprospectos" element={<SeguimientoProspecto/>}/>
        <Route path="/seguimientomatriculados" element={<SeguimientoMatriculados/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/formulariopagos" element={<FormularioPagos/>}/>
        <Route path="/formularioregistro" element={<FormularioRegistro/>}/>
        <Route path="/formulariocosta" element={<FormularioCosta/>}/>
        <Route path="/formulariopcei" element={<FormularioPCEI/>}/>
        <Route path="/formulariosierra" element={<FormularioSierra/>}/>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
