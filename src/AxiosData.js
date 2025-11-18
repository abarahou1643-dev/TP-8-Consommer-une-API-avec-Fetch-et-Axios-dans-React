import { useState, useEffect } from 'react';
import axios from 'axios';

function AxiosData() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchUsers = () => {
        setLoading(true);
        setError(null);

        axios
            .get('https://jsonplaceholder.typicode.com/users')
            .then((response) => setUsers(response.data))
            .catch((err) => {
                if (err.response) {
                    // Erreur de réponse HTTP (4xx, 5xx)
                    setError(`Erreur ${err.response.status}: ${err.response.statusText}`);
                } else if (err.request) {
                    // Pas de réponse reçue
                    setError('Erreur réseau: Impossible de contacter le serveur');
                } else {
                    // Erreur de configuration
                    setError(`Erreur: ${err.message}`);
                }
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    if (loading) return <div className="loading">Chargement des utilisateurs...</div>;
    if (error) return (
        <div className="error">
            <div className="error-title">Erreur lors du chargement</div>
            <div>{error}</div>
            <button
                onClick={fetchUsers}
                className="reload-button axios"
                style={{ marginTop: '15px' }}
            >
                🔄 Réessayer
            </button>
        </div>
    );

    // Calcul des statistiques
    const uniqueCities = new Set(users.map(user => user.address.city)).size;
    const companies = new Set(users.map(user => user.company.name)).size;

    return (
        <div>
            <button
                onClick={fetchUsers}
                className="reload-button axios"
            >
                🔄 Recharger les données
            </button>
            <div className="stats">
                <span>👥 {users.length} utilisateurs</span>
                <span>🌍 {uniqueCities} villes différentes</span>
                <span>🏢 {companies} entreprises</span>
            </div>
            <ul className="data-list">
                {users.map((user) => (
                    <li key={user.id} className="user-item">
                        <div className="user-name">
                            {user.name}
                            <span style={{
                                fontSize: '0.7rem',
                                backgroundColor: '#007bff',
                                color: 'white',
                                padding: '2px 8px',
                                borderRadius: '10px',
                                marginLeft: '10px',
                                fontWeight: 'normal'
                            }}>
                ID: {user.id}
              </span>
                        </div>

                        <div className="user-info">
                            <div className="user-detail">
                                <span className="icon">📧</span>
                                <span>
                  <a
                      href={`mailto:${user.email}`}
                      style={{ color: '#007bff', textDecoration: 'none' }}
                      onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                      onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                  >
                    {user.email}
                  </a>
                </span>
                            </div>

                            <div className="user-detail">
                                <span className="icon">🌐</span>
                                <span>
                  <a
                      href={`http://${user.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#28a745', textDecoration: 'none' }}
                      onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                      onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                  >
                    {user.website}
                  </a>
                </span>
                            </div>

                            <div className="user-detail">
                                <span className="icon">📞</span>
                                <span>{user.phone}</span>
                            </div>

                            <div className="user-detail">
                                <span className="icon">🏠</span>
                                <span>
                  {user.address.street}, {user.address.suite}<br />
                                    {user.address.zipcode} {user.address.city}
                </span>
                            </div>

                            <div className="user-detail">
                                <span className="icon">🏢</span>
                                <span>
                  <strong>{user.company.name}</strong><br />
                  <em>"{user.company.catchPhrase}"</em><br />
                  <small>BS: {user.company.bs}</small>
                </span>
                            </div>
                        </div>

                        <div style={{
                            marginTop: '10px',
                            padding: '8px',
                            backgroundColor: '#e9ecef',
                            borderRadius: '5px',
                            fontSize: '0.8rem',
                            color: '#495057'
                        }}>
                            <strong>Coordonnées GPS:</strong> {user.address.geo.lat}, {user.address.geo.lng}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AxiosData;