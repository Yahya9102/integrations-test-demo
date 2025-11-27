import { useEffect, useState } from "react";

type User = {
    id: number;
    name: string;
};

export function UserList() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");



    useEffect(() => {
        async function loadUsers() {
            try {
                setLoading(true);
                setError("");


                const res = await fetch("/api/users");

                if (!res.ok) {
                    throw new Error("Kunde inte hämta användare")                
                }

                
                const data: User[] = await res.json()
                setUsers(data)



            // eslint-disable-next-line @typescript-eslint/no-explicit-any    
            }catch (err: any) {
                setError(err.message ?? "Okänt fel")
            } finally {
                setLoading(false)
            }

        }
          loadUsers()
    },[])


if (loading) {
    return <p>Laddar användare...</p>
}    

if (error){
    return <p role="alert">Fel: {error}</p>
}


return (
    <div>
        <h1>Användare</h1>
        {users.length === 0 ? (
            <p>Inga användare hittades.</p>
        ): (
            <ul>
                {users.map((u) => (
                    <li key={u.id} >{u.name}</li>
                ))}
            </ul>
        )}
    </div>
)}

