"use client"

import { useParams } from "next/navigation";
import { FC } from "react";


type MeuNomeProps = {
    name: string;
    age: number;
    birthDate: Date;
};

export const MeuNome: FC<MeuNomeProps> = ({name, age, birthDate}) => (
    <p>
        Meu nome é {name} e tenho {age} anos de idade e 
                nasci em {birthDate.toLocaleDateString("pt-BR")}      
    </p>
);
