// App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SeguimientoProspecto from "./pages/SeguimientoProspecto";
import BusquedaProspecto from "./pages/BusquedaProspecto";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/busquedaprospecto" element={<BusquedaProspecto/>}/>
        <Route path="/seguimientoprospectos" element={<SeguimientoProspecto/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
