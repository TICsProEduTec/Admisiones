import { useEffect, useMemo, useState } from "react";
import { Payment, columns } from "./columns"
import { DataTable } from "./data-table"
import * as serveFns from "@/server/gas"
import ModalObservation from "./Modal";
import ModalCambioDatosP from "./Modal2";
import { useNavigate } from "react-router-dom";
import ModalNotificacionEA from "./Modal3";


async function getData(name: string, oferta:string): Promise<Payment[]> {
  try {
    const data = await serveFns.filtrarEstudiantesPorNombre(name, oferta);
    //console.log("Datos obtenidos:", data);
    // Asegúrate de que data es un arreglo
    if (typeof data === 'string') {
      console.warn('Se recibió una cadena, intentando parsear como JSON:');
      const parsedData = JSON.parse(data); // Intenta convertirla de cadena a objeto
      if (Array.isArray(parsedData)) {
        return parsedData.map((item: any, index: number) => ({
          id: index,
          nombreProspecto: item.nombreProspecto,
          fechaIngreso: new Date(item.fechaIngreso).toISOString(),
          oferta: item.oferta,
          canalesDifusion: item.canalesDifusion,
          numeroCedula: item.numeroCedula,
          ciudad: item.ciudad,
          celular: item.celular,
          observacion: item.observacion,
          nivelInteres: item.nivelInteres,
          estado: item.estado,
          formulario1: item.formulario1,
          formulario2: item.formulario2,
        }));
      } else {
        console.error('El resultado después de parsear no es un arreglo:');
        return []; // Maneja como desees cuando no es un arreglo
      }
    } else if (Array.isArray(data)) {
      return data.map((item: any, index: number) => ({
        id:index,
        nombreProspecto: item.nombreProspecto,
        fechaIngreso: new Date(item.fechaIngreso).toISOString(),
        oferta: item.oferta,
        canalesDifusion: item.canalesDifusion,
        numeroCedula: item.numeroCedula,
        ciudad: item.ciudad,
        celular: item.celular,
        observacion: item.observacion,
        nivelInteres: item.nivelInteres,
        estado: item.estado,
        formulario1: item.formulario1,
        formulario2: item.formulario2,
      }));
    } else {
      console.error('El resultado no es un arreglo ni una cadena JSON:');
      return []; // Maneja el caso donde no es ni arreglo ni cadena JSON
    }
  } catch (error) {
    console.error(error);
    return [];
  }
}

interface TableSeguimientoProps {
  nameA: string;
}

export default function TableSeguimiento({ nameA }: TableSeguimientoProps) {
  const navigate = useNavigate();
  const [data, setData] = useState<Payment[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedObservation, setSelectedObservation] = useState<string | null>(null);
  const [numCelular, setNumCelular] = useState('');
  const [blockedData, setBlockedData] = useState<{matriculados:Set<string>; pagos:Set<string>} | null>(null);
  //Modal2 -> cambio de datos
  const [openModal2, setOpenModal2] = useState(false);
  const [nombreProspecto, setNombreProspecto] = useState<string | null>('');
  const [oferta, setOferta] = useState<string | null>('');
  const [canalesDifusion, setCanalesDifusion] = useState<string | null>('');
  const [ciudad, setCiudad] = useState<string | null>('');
  const [numeroCedula, setNumeroCedula] = useState<string | null>('');
  const [cursoP, setCursoP] = useState<string | null>('');
  const [nivelInteresP, setNivelInteresP] = useState<string | null>('');
  //Modal3 -> notificacion de estudiantes antiguos
  const [openModal3, setOpenModal3] = useState(false);
  const [text, setText] = useState('');
  const [buttonClick, setButtonClick] = useState(false);
  //
  const [selectedOferta, setSelectedOferta] = useState("ORDINARIO FORMAL COSTA");
  useEffect(() => {
    let isMounted = true;
    getData(nameA, selectedOferta).then((data) => {
      if(isMounted){
        setData(data);        
      }
      });
      return () => {
        isMounted = false;
      };
  }, [nameA, selectedOferta]);
  //handle de instancias en los modales
  const handleObservationChange = (observation: string, celular:string) => {
    setSelectedObservation(observation);
    setNumCelular(celular);
    setOpen(true);
  };
  const handleDataChange = (nombreProspecto: string, oferta: string, canalesDifusion: string, numeroCedula: string, ciudad: string, celular:string, nivelInteres:string) => {
    setNombreProspecto(nombreProspecto);
    setOferta(oferta);
    setCanalesDifusion(canalesDifusion);
    setNumeroCedula(numeroCedula);
    setCiudad(ciudad);
    setNumCelular(celular);
    setNivelInteresP(nivelInteres)
    setCursoP(cursoP);
    setOpenModal2(true);
  };
  const handleNotificacionE_A = (text:string) => {
    setOpenModal3(true);
    setText(text)
  }
  //Envios al backend
  const handleChangeObservation = (x: string, text: string) => {
    serveFns.retornarObservacion(x, text, nameA)
      .then(response => {
        setData(prevData => prevData.map(item => item.celular === x ? { ...item, observacion: text } : item));
      })
      .catch(error => {
        console.error(error);
      });
    setOpen(false);
  };
  const handleChangedData = (
    nombreProspecto:string, 
    ofertaP:string,
    canalesDifusionP:string, 
    numeroCedulaP:string, 
    ciudadP:string, 
    numCelular:string,
    nivelInteres:string,
  ) => {
    serveFns.sendChangedData(
      nombreProspecto, 
      ofertaP,
      canalesDifusionP, 
      numeroCedulaP, 
      ciudadP, 
      numCelular,
      nivelInteres,
    )
      .then(response => {
        if(response === "success"){
           setData(prevData =>
            prevData.map(item =>
              item.celular === numCelular
                ? {
                    ...item,
                    nombreProspecto,
                    oferta: ofertaP,
                    canalesDifusion: canalesDifusionP,
                    numeroCedula: numeroCedulaP,
                    ciudad: ciudadP,
                    nivelInteres: nivelInteres,
                  }
                : item
            )
          );
          {/*}
          getData(nameA, selectedOferta).then((data) => {
            setData(data);
          });
          */}
          reloadBlockedData();
          console.log('Cambiando datos');
        }
      })
      .catch(error => {
        console.error(error);
      });
    setOpenModal2(false);
  };
  //
  const getAllBlockedData = async (): Promise<{ matriculados: Set<string>; pagos: Set<string> }> => {
    try {
        const [matriculados, pagos] = await Promise.all([
            serveFns.getAllMatriculados(),
            serveFns.getAllPagos()
        ]);
        const parsedMatriculados = typeof matriculados === "string" ? JSON.parse(matriculados) : matriculados;
        const parsedPagos = typeof pagos === "string" ? JSON.parse(pagos) : pagos;
        const matriculadosAsString = parsedMatriculados.map((item: any) => String(item).trim());
        const pagosAsString = parsedPagos.map((item: any) => String(item).trim());
        return { matriculados: new Set<string>(matriculadosAsString), pagos: new Set<string>(pagosAsString) };
    } catch (error) {
        console.error("Error al obtener datos bloqueados:", error);
        return { matriculados: new Set<string>(), pagos: new Set<string>() };
    }
  };
  useEffect(() => {
    getAllBlockedData().then(setBlockedData);
  }, []);
  const reloadBlockedData = () => {
    setTimeout(() => {
      getAllBlockedData().then(setBlockedData);
    }, 5000);
  };
  const memoizedDataTable = useMemo(() => {
    if(!blockedData){
      return <p className="text-white">Cargando datos...</p>
    }
    return (
      <DataTable
        key={selectedOferta} 
        columns={columns(handleObservationChange, blockedData,selectedOferta, nameA, navigate, handleDataChange, handleNotificacionE_A, reloadBlockedData)} 
        data={data} 
        selectedOferta={selectedOferta}
        setSelectedOferta={setSelectedOferta}
        />
      );
  }, [data, blockedData, selectedOferta])
 
  return (
    <div>
      <div className="flex flex-col items-center justify-center py-4 text-white">
        <p><b>El siguiente listado son tus Prospectos:</b></p>
      </div>
      
      <div className="container mx-auto py-10">
        {memoizedDataTable}
      </div>
      <ModalObservation
        open={open}
        onClose={() => setOpen(false)}
        numCelular={numCelular}
        selectedObservation={selectedObservation ?? ""}
        setSelectedObservation={setSelectedObservation}
        handleChangeObservation={handleChangeObservation}
      />
      <ModalCambioDatosP
        openModal2={openModal2}
        onClose={()=> setOpenModal2(false)}
        //instanciando a las variables
        nameP={nombreProspecto ?? ""}
        setNameP={setNombreProspecto}
        ofertaP={oferta ?? ""}
        setOfertaP={setOferta}
        canalesDifusionP={canalesDifusion ?? ""}
        setCanalesDifusionP={setCanalesDifusion}
        numeroCedulaP={numeroCedula ?? ""}
        setNumeroCedulaP={setNumeroCedula}
        ciudadP={ciudad ?? ""}
        setCiudad={setCiudad}
        numCelular={numCelular}
        nivelInteresP={nivelInteresP ?? ''}
        setNivelInteresP={setNivelInteresP}
        handleChangedData={handleChangedData}
      />
      <ModalNotificacionEA
        open={openModal3}
        onClose={() => setOpenModal3(false)}
        //Instancia de la variable
        text={text}
        buttonClick={setButtonClick}
      />
    </div>
    
  )
}
