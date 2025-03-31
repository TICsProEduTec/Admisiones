import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import * as serveFns from "@/server/gas";
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        serveFns.checkLogin(username)
            .then(response => {
                if(response === 'TRUE'){
                    navigate("/dashboard", {state: {username}});
                }else {
                    alert("Credenciales incorrectas")
                }
            })
            .catch(error => {
                console.log(error)
            });
    };


  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Bienvenido de nuevo</CardTitle>
          <CardDescription>
            Sistema de seguimiento de admisiones
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="grid gap-6">
              <div className="flex flex-col gap-4">
              </div>
              <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                <span className="relative z-10 bg-background px-2 text-muted-foreground">
                  Ingrese su credencial
                </span>
              </div>
              <div className="grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="text">Credencial</Label>
                  <Input
                    id="id_credencial"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="UE-RG001"
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Ingresar
                </Button>
              </div>
              <div className="text-center text-sm">
                Si sus credenciales son incorrectas, comuníquese con el Departamento de Admisiones                
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary  ">
        © 2025 ProEduTec. Todos los derechos reservados. 
      </div>
    </div>
  )
}
