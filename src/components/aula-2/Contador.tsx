"use client"
import { useEffect, useState } from "react";
import { Button } from "./Button";

export const Contador = () => {

const [contador, setContador] = useState(0);
const [obj, setObj] = useState("");

useEffect(() => {
    console.log("contador atualizado");
}, [contador]);


useEffect(() => {
    console.log("obj atualizado");
}, [obj]);

return ( 
    <div className="grid gap-y-4">
        <h2>Contador</h2>
        <p>Numero atual: {contador}</p>
        <div className="flex gap-x-2">
          <Button onClick={() => setContador(contador - 3)} children={-3}/>
          <Button onClick={() => setContador(contador - 1)} children={-1}/>
          <Button onClick={() => setContador(contador + 1)} children={1}/>
          <Button onClick={() => setContador(contador + 3)} children={3}/>
        </div>

         <div className="flex gap-x-2">
            <input className="px-4 py 1 border border-gray-500" value={obj} onChange={(e) => setObj(e.target.value)}/>
            <Button onClick={() => setObj("")} children="Limpar"/>
        </div>
    </div>

)};

export default Contador;