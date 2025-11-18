import { useState, useEffect } from 'react';

function FetchData() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = () => {
        setLoading(true);
        setError(null);

        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Erreur réseau');
                }
                return response.json();
            })
            .then((data) => setPosts(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <div className="loading">Chargement des articles...</div>;
    if (error) return (
        <div className="error">
            <div className="error-title">Erreur lors du chargement</div>
            <div>{error}</div>
            <button
                onClick={fetchData}
                className="reload-button"
                style={{ marginTop: '15px' }}
            >
                🔄 Réessayer
            </button>
        </div>
    );

    return (
        <div>
            <button
                onClick={fetchData}
                className="reload-button"
            >
                🔄 Recharger les données
            </button>
            <div className="stats">
                <span>📊 {posts.slice(0, 10).length} articles affichés</span>
                <span>📝 Total: {posts.length} articles</span>
            </div>
            <ul className="data-list">
                {posts.slice(0, 10).map((post) => (
                    <li key={post.id} className="post-item">
                        <div className="post-title">
                            #{post.id} - {post.title}
                        </div>
                        <div className="post-body">
                            {post.body.substring(0, 80)}...
                        </div>
                        <div style={{
                            fontSize: '0.8rem',
                            color: '#6c757d',
                            marginTop: '8px',
                            display: 'flex',
                            justifyContent: 'space-between'
                        }}>
                            <span>👤 User ID: {post.userId}</span>
                            <span>📖 {Math.ceil(post.body.length / 50)} min read</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default FetchData;