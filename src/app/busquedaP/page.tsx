import { BusquedaP } from "@/components/busquedaP/busquedaP"
import { Navbar } from "@/components/navbar/page"
interface BusquedaProspectProps{
  nameAs: string;
}

export default function BusquedaPros({nameAs}:BusquedaProspectProps) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
        <div className="w-full max-w-sm md:max-w-3xl">
            <BusquedaP nameA={nameAs}/>
        </div>
    </div>
  )
}
