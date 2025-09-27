import Image from "next/image";

// export default function Page() {
//   return (
//     <div>
//       Page
//     </div>
//   );
// }

import {MeuNome} from '@/components/MeuNome';
import { Hobbies } from "@/components/Hobbies";
import { Imagem } from "@/components/Imagem";
import Link from "next/link";

type PageProps = {
  params: Promise<{
    name: string;
  }>;
};

const Page = async ({ params }: PageProps ) => { 
const { name } = await params;
return (
  <div className="p-4 grid gap-y-4">
    <MeuNome name={name} age={32} birthDate={new Date()} />
    <Hobbies/>
    <div>
      <p>Gosto de:</p>
      <Imagem/>
      <Link className="underline" href="/nivel-0" >Voltar {name}</Link>
    </div>
  </div>
)}
export default Page;