import BusquedaProspecto from "./pages/BusquedaProspecto"
import SeguimientoProspecto from "./pages/SeguimientoProspecto"
export const routes = [
    {
        title: "Búsqueda de Prospecto",
        url: "/busquedaprospecto",
        component: BusquedaProspecto
    },
    {
        title: "Seguimiento",
        url: "/seguimientoprospectos",
        component:SeguimientoProspecto
    }
]