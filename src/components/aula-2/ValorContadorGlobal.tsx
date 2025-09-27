"use client"
import { useContext} from "react";
import { ContadorContext } from "@/context/aula-2/ContadorContext";
import Button from "./Button";

export const ValorContadorGlobal = () => {
    const {contador, setContador} = useContext(ContadorContext)
    return <>  
        <div className="grid gap-y-4">
            <p>Valor do meu Contador Global: {contador}</p>
        </div>
    </>
};

export default ValorContadorGlobal;