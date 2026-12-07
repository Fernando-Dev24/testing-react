import { useUsers } from "../hooks/use-users";

export const UserDirectory = () => {
  const { users, loading, error } = useUsers();

  if (loading) return <p aria-label="loading">Cargando...</p>;
  if (error)
    return (
      <p aria-label="error" role="alert">
        {error.message}
      </p>
    );

  return (
    <article>
      <h2>Usuarios</h2>
      <hr />

      <article aria-label="user container">
        {users.length ? (
          users.map((user) => (
            <div key={user.id} aria-label="user item" role="region">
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
