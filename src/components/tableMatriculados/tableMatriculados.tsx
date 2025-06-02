import { useEffect, useMemo, useState } from "react";
import { Payment, columns } from "./columns"
import { DataTable } from "./data-table"
import * as serveFns from "@/server/gas"
import ModalSendGmail from "./Modal";

async function getData(name: string, oferta:string): Promise<Payment[]> {
  try {
    const data = await serveFns.filtrarEstudiantesMatriculadosPorNombre(name, oferta);
    
    // Asegúrate de que data es un arreglo
    if (typeof data === 'string') {
      console.warn('Se recibió una cadena, intentando parsear como JSON:');
      const parsedData = JSON.parse(data); // Intenta convertirla de cadena a objeto
      if (Array.isArray(parsedData)) {
        return parsedData.map((item: any, index: number) => ({
          id: index,
          nombrEstudiante: item.nombrEstudiante,
          marcaTempporal: new Date(item.marcaTempporal).toISOString(),
          oferta: item.oferta,
          numeroCedula: item.numeroCedula,
          curso: item.curso,
          genero: item.genero,
          nacionalidad: item.nacionalidad,
          ciudad: item.ciudad,
          direccion: item.direccion,
          nombrePadres: item.nombrePadres,
          cedulaPadres: item.cedulaPadres,
          celularEstudiante: item.celularEstudiante,
          correo: item.correo,
          parentesco: item.parentesco,
          celularPadres: item.celularPadres,
        }));
      } else {
        console.error('El resultado después de parsear no es un arreglo:');
        return []; // Maneja como desees cuando no es un arreglo
      }
    } else if (Array.isArray(data)) {
      return data.map((item: any, index: number) => ({
        id: index,
        nombrEstudiante: item.nombrEstudiante,
        marcaTempporal: new Date(item.marcaTempporal).toISOString(),
        oferta: item.oferta,
        numeroCedula: item.numeroCedula,
        curso: item.curso,
        genero: item.genero,
        nacionalidad: item.nacionalidad,
        ciudad: item.ciudad,
        direccion: item.direccion,
        nombrePadres: item.nombrePadres,
        cedulaPadres: item.cedulaPadres,
        celularEstudiante: item.celularEstudiante,
        correo: item.correo,
        parentesco: item.parentesco,
        celularPadres: item.celularPadres,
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

interface TableMatriculadosProps {
  nameA: string;
}

export default function TableMatriculados({ nameA }: TableMatriculadosProps) {
  const [data, setData] = useState<Payment[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedObservation, setSelectedObservation] = useState<string | null>(null);
  const [numCelular, setNumCelular] = useState('');
  const [blockedData, setBlockedData] = useState<{matriculados:Set<string>; pagos:Set<string>} | null>(null);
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
  
  const handleObservationChange = (observation: string, celular:string) => {
    console.log("Test se envio");
    setSelectedObservation(observation);
    setNumCelular(celular);
    setOpen(true);
  };
  const handleChangeObservation = (x: string, text: string) => {
    console.log('Cambiando observación:', x, text);
    serveFns.retornarObservacion(x, text, nameA)
      .then(response => {
        //setData(prevData => prevData.map(item => item.celular === x ? { ...item, observacion: text } : item));
      })
      .catch(error => {
        console.error(error);
      });
    setOpen(false);
  };
  const getAllBlockedData = async (): Promise<{ matriculados: Set<string>; pagos: Set<string> }> => {
    try {
        const [matriculados, pagos] = await Promise.all([
            serveFns.getAllMatriculados(),
            serveFns.getAllPagos()
        ]);
        const parsedMatriculados = typeof matriculados === "string" ? JSON.parse(matriculados) : matriculados;
        const parsedPagos = typeof pagos === "string" ? JSON.parse(pagos) : pagos;
        // Transformar todos los elementos en cadenas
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
  
  const sendCertificado = async (num:string) => {
        try {
            const text = await serveFns.generarCertificadoPorCedula(num);
            return text;
        } catch (error) {
            console.log(error);
            return null;
        }
    }

    const handleSendCertificado = (numeroCedula:string) => {
        sendCertificado(numeroCedula)
            .then((response) => {
                if (response) {
                    console.log("Certificado enviado:", response);
                    setOpen(true);
                } else {
                    console.error("Error al enviar el certificado.");
                }
            })
            .catch((error) => {
                console.error("Error al enviar el certificado:", error);
            });
    };
    const handleSendCredenciales = (numeroCedula:string) => {
        serveFns.generarCredencialesPorCedula(numeroCedula)
            .then((response) => {
                if (response) {
                    console.log("Credenciales enviadas:", response);
                    setOpen(true);
                } else {
                    console.error("Error al enviar las credenciales.");
                }
            })
            .catch((error) => {
                console.error("Error al enviar las credenciales:", error);
            });
    }


  
  const memoizedDataTable = useMemo(() => {
    if(!blockedData){
      return <p>Cargando datos...</p>
    }
    return (
      <DataTable 
        key={selectedOferta} 
        columns={columns(handleSendCertificado, handleSendCredenciales)} 
        data={data} 
        selectedOferta={selectedOferta}
        setSelectedOferta={setSelectedOferta}
      />
    );
  }, [data, blockedData])
 
  return (
    <div>
      <div className="flex flex-col items-center justify-center py-4 text-white">
        <p><b>El siguiente listado son tus estudiantes matriculados:</b></p>
      </div>
      <div className="container mx-auto py-10">
        {memoizedDataTable}
      </div>
      <ModalSendGmail
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
    
  )
}
