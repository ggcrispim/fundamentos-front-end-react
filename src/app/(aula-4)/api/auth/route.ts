import{NextResponse} from 'next/server'

import {SignJWT} from "jose"
import { User } from '@/context/aula-4/AuthContext';

const secret = new TextEncoder().encode(process.env.JWT_SECRET)
const alg = "HS256";
const fakeUsers = [
    "admin@example.com", "user@example.com"
]


export async function POST(req: Request) {
    const {email, password} = await req.json();


    if(fakeUsers.includes(email)) {
        if(password === "123456") {

            const user: User = {email, role: email.split("@")[0]}
            
            const token = await new SignJWT(user)
            .setExpirationTime("1h")
            .setProtectedHeader({alg})
            .sign(secret);

            const response = NextResponse.json({token, user});
            
            response.cookies.set("token", token, {
                secure: true,
                path: "/",
                maxAge: 60 * 60
            });

            return response;
        } else {
             return NextResponse.json(
            {"message": "Senha invalida"},
            {status: 401}
            );
        }
      
    } else {
            return NextResponse.json(
            {"message": "Usuario não encontrado"},
            {status: 401}
            );
        }
}