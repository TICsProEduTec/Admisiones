import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import * as serveFns from "@/server/gas"
import { useState } from "react"
import Modal from "./Modal";
import { useNavigate } from "react-router-dom"
//Implementacion de react-phone-input-2
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

interface BusquedaProps{
  nameA:string;
}

export function BusquedaP({
  className,
  nameA,
  ...props
}: React.ComponentProps<"div"> & BusquedaProps) {
  const navigate = useNavigate();
  const [num, setNum] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{ numP?: string; nomA?: string; fecha?: string;  estado?:string; error?: string }>({});
  const handleButtonNavigate = (path:string, numeroCelular:string): void => {
    navigate(path, { state: {numeroCelular}});
  }
  const handleSubmitNumP = async (num: string) => {
    try {
      const data = await serveFns.verificacionNum(num);
      const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
      setModalContent(parsedData);
      setIsModalOpen(true);
    } catch (error) {
      console.log(num);
      console.error(error);
      setModalContent({error: "Error debes ingresar el prefijo 593"});
      setIsModalOpen(true);
    }
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmitNumP(num);
  };
  const handleReinsertarProspecto = async (numP: string, asesor: string) => {
    try {
      const response = await serveFns.reinsertarProspecto(numP, asesor); // Llama a la función en el servidor
      console.log("Numero: ", numP);
      console.log("Asesor: ", asesor)
      console.log("Prospecto reintegrado:", response);
      setModalContent({ ...modalContent, estado: "REINSERTADO" }); // Actualiza el estado del modal
    } catch (error) {
      console.error("Error al reinsertar el prospecto:", error);
      setModalContent({ ...modalContent, error: "Error al reinsertar el prospecto" });
    }
  };
  return (
    <div className={cn("flex flex-col gap-6 w-full max-w-3xl mx-auto px-2 md:px-0", className)} {...props}>
      <Card className="overflow-hidden w-full">
        <CardContent className="grid grid-cols-1 md:grid-cols-2 p-0">
          <div className="relative hidden bg-muted md:block min-h-[250px]">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQthaOBmsypJGDFG6mSf5CTEqc96QCPuiiBcg&s"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
          <form className="p-4 sm:p-6 md:p-8 flex flex-col justify-center" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">Búsqueda de Prospectos</h1>
                <p className="text-balance text-muted-foreground">
                  Ingresa el número de tu prospecto
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Número de celular</Label>
                {/*Implementación de react-phone-input-2*/}
                <PhoneInput
                  country={'ec'}
                  value={num}
                  onChange={setNum}
                  enableAreaCodes={true}
                />
              </div>
              <Button type="submit" className="w-full">
                Buscar🧐
              </Button>
              <div className="text-center text-sm">
                Una vez respondido el formulario, recuerda esperar unos segundo😉
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
        © 2025 ProEduTec. Todos los derechos reservados.
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} >
        <h2 className="text-lg font-bold">Resultado de la búsqueda</h2>
        {modalContent && !modalContent.error ? (
          modalContent.numP ?(
            modalContent.estado === "PERDIDO" ? (
              <div className="mt-4">
                <p className="text-center text-red-400">
                  <strong>Este prospecto está caducado. ¿Quieres reinsertarlo? 🕒</strong>
                </p>  
                <p><strong>Número de Prospecto:</strong> {modalContent.numP}</p>
                <p><strong>Nombre de la Academia:</strong> {modalContent.nomA}</p>
                <p><strong>Fecha:</strong> {modalContent.fecha ? new Date(modalContent.fecha).toLocaleString() : "Fecha no disponible"}</p>
                <div className="mt-4 flex justify-center">
                  <Button onClick={() => modalContent.numP && handleReinsertarProspecto(modalContent.numP, nameA)}>Reinsertar</Button>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <p className="text-center text-red-400"><strong>Este prospecto ya esta registrado🙁</strong></p>
                <p><strong>Número de Prospecto:</strong> {modalContent.numP}</p>
                <p><strong>Nombre de la Academia:</strong> {modalContent.nomA}</p>
                <p><strong>Fecha:</strong> {modalContent.fecha ? new Date(modalContent.fecha).toLocaleString() : "Fecha no disponible"}</p>
              </div>
            ) 
          ):(
            <div className="mt-4">
              <p className="text-center"><strong>Este numero no esta prospectado🤩</strong></p>
              <p className="text-center">Por favor ingresa al siguiente formulario para registrarlo😎</p>
              <a 
                //href="https://docs.google.com/forms/d/e/1FAIpQLSf9_LaE-X_oZDXAK6ODO9-koqhbZDLnjq_avVVzTKu9oUUl1w/viewform" 
                //target="_blank" 
                //rel="noopener noreferrer"
                onClick={e => {
                  e.preventDefault();
                  handleButtonNavigate('/formularioregistro', num ?? "");
                }}
              >
                <Button>Ir a formulario🚀</Button>
              </a>
            </div>
          )
        ) : (
          <p className="mt-4 text-center text-red-400"><strong>❌{modalContent?.error}🙃</strong></p>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={() => setIsModalOpen(false)}>Cerrar</Button>
        </div>
      </Modal>
    </div>
  )
}
