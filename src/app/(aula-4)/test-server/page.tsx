import { fetchWithToken } from "@/context/lib/aula-4/fetchWithToken";
import { cookies } from "next/headers";

type Post = {
    id: number;
    title: string;
    content: string;
    author: string;
    date: string;
    category: string;
}

export default async function Page() {
    const cookieStore = await cookies();
    const storedToken = cookieStore.get("token")?.value;

    if(!storedToken) {
        return null;
    }
    const response = await fetchWithToken("http://localhost:3000/api/protected", storedToken);
    const data = await response.json();

    return <div>{JSON.stringify(data)}</div>
    
}
