import React, { use, useEffect, useState } from 'react'
import type { User } from '../type/user'
import { API_URL } from '../constants/api';

const Users: React.FC = () => {

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        //api
        const fetchUsers = async () => {

            try {
                const response = await fetch(API_URL);
                if (!response.ok) throw new Error("Error al obtener la data");
                const data: User[] = await response.json();
                console.log("Datos de la Api", data)
                setUsers(data)

            } catch (err: any) {
                setError(err.message);

            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, [])//se ejecuta al montar la app


    return (
        <>
            <div>La lista de Usuarios</div>
            <ul>

                {users.map(user => (
                    <p key={user.id}> {user.name} - {user.email}</p>

                ))}

            </ul>
        </>
    )
}

export default Users
