import { useFetch } from '../hooks/useFetch.jsx';
import { useState } from 'react';
import { useDebounce } from '../hooks/useDebounce.jsx';

function Users () {

    const {data: users, loading, error} = useFetch('https://jsonplaceholder.typicode.com/users');

    const [search, setSearchTerm ] = useState('');

    const debounceSearch = useDebounce(search, 800);
    const filteredUsers = users.filter(( user ) => user.name.toLowerCase().includes(debounceSearch.toLowerCase()));

    return (
        <div>
            <h1>Users</h1>
            <div>
                <input type="text" value={search} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            {loading && <p>Loading...</p>}
            {error && <p>Не удалось загрузить пользователей</p>}
            <ul>
                {filteredUsers.map((user) => (<li key={user.id}>{user.name}</li>))}
            </ul>

        </div>
    );
};

export default Users;