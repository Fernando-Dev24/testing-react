import { useUsers } from "../hooks/use-users";

export const UserDirectory = () => {
  const { users, loading, error } = useUsers();

  if (loading) return <p aria-label="loading">Cargando...</p>;
  if (error) return <p aria-label="error">{error.message}</p>;

  return (
    <article>
      <h2>Usuarios</h2>
      <hr />

      <article aria-label="users">
        {users.length ? (
          users.map((user) => (
            <div key={user.id}>
              <p>{user.name}</p>
              <p>{user.email}</p>
            </div>
          ))
        ) : (
          <p>No hay usuarios</p>
        )}
      </article>
    </article>
  );
};
