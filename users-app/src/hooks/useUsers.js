import { useCallback, useEffect, useState } from 'react';
import { fetchUsers } from '../api/users';

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async (force = false) => {
    setLoading(true);
    setError(null);
    try {
      setUsers(await fetchUsers(force));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(false); }, [load]);

  const reload = useCallback(() => load(true), [load]);

  return { users, loading, error, reload };
}
