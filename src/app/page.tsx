import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-4xl font-bold text-white-800 mb-4">Aulas</h1>
      <li>
        <Link href="/nivel-0" className="text-blue-600 hover:text-blue-800 underline text-lg">
          Nivel-0
        </Link>
      </li>
      <li>
        <Link href="/nivel-1" className="text-blue-600 hover:text-blue-800 underline text-lg">
          Nivel-1
        </Link>
      </li>
      <li>
        <Link href="/nivel-2" className="text-blue-600 hover:text-blue-800 underline text-lg">
          Nivel-2
        </Link>
      </li>
       <li>
        <Link href="/nivel-3/server-side" className="text-blue-600 hover:text-blue-800 underline text-lg">
          Nivel-3 - Server-Side
        </Link>
      </li>
       <li>
        <Link href="/nivel-3/client-side" className="text-blue-600 hover:text-blue-800 underline text-lg">
          Nivel-3 - Client-Side
        </Link>
      </li>

       <li>
        <Link href="/nivel-3/community-libraries" className="text-blue-600 hover:text-blue-800 underline text-lg">
          Nivel-3 - Community-Libraries
        </Link>
      </li>
    </div>
  );
}
