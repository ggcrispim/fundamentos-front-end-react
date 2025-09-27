"use client"
import { useContext} from "react";
import { ContadorContext } from "@/context/aula-2/ContadorContext";
import Button from "./Button";

export const ContadorGlobal = () => {
    const {contador, setContador} = useContext(ContadorContext)
    return <>  
        <div className="grid gap-y-4">
            <h2>Contador</h2>
            <p>Numero atual: {contador}</p>
            <div className="flex gap-x-2">
              <Button onClick={() => setContador(contador - 3)} children={-3}/>
              <Button onClick={() => setContador(contador - 1)} children={-1}/>
              <Button onClick={() => setContador(contador + 1)} children={1}/>
              <Button onClick={() => setContador(contador + 3)} children={3}/>
            </div>
        </div>
    </>
};

export default ContadorGlobal;