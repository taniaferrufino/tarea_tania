interface User {
    id: number;
    name: string;
    isActive: boolean;
    role?: string;
}

export const UserList = () => {
    const users: User[] = [
        { id: 1, name: "Alvaro", isActive: true, role: "Admin" },
        { id: 2, name: "Wendell", isActive: false },
        { id: 3, name: "Nathalie", isActive: true, role: "propietario" },
        { id: 4, name: "Harry", isActive: false, role: "inspector" },
    ];

    return (
        <div>
            <h3 className="text-2xl mb-4">Lista de Usuarios</h3>
            {users.map((user) => (
                <div key={user.id} className="border p-4 mb-2 rounded">
                    <p>Id: {user.id}</p>
                    <p>Nombre: {user.name}</p>
                    <p>Estado: {user.isActive ? "Activo" : "Inactivo"}</p>
                    <p>Rol: {user.role ?? "Sin rol"}</p>
                </div>
            ))}
        </div>
    );
};
