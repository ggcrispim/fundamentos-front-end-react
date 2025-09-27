"use client";

import {useState } from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/context/aula-4/AuthContext"
import Button from "@/components/aula-2/Button";


export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const[error, setError] = useState("");

  const {login} = useAuth();

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("")

    if(!email || !password) {
      setError("Preenche o formulário para continuar");
      return;
    }

    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError((err as Error).message)
    }
  };

  return (
    <div className="w-screen h-screen">
      <div className="grid gap-y-4 p-4 border-white-900 rounded">
        <h1 className="text-3xl font-bold">LOGIN</h1>

        {error && 
          <p className="p-2 bg-red-900 text-white font-bold rounded w-96">{error}</p> 
        }

        <form onSubmit={handleSubmit} className="grid gap-y-2 w-96">
          <input
            className="p-2 border border-white-900 rounded w-96"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />

          <input
            className="p-2 border border-white-900 rounded w-96"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha"
            type="password"
          />
          
          <Button type="submit">Entrar</Button>
        </form>
      </div>
    </div>
  );
};