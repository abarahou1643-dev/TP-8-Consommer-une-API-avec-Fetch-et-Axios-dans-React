import './App.css';
import FetchData from './FetchData';
import AxiosData from './AxiosData';

function App() {
    return (
        <div className="app">
            <header className="app-header">
                <h1 className="app-title">TP – Consommer une API avec React</h1>
                <p className="app-subtitle">Utilisation de Fetch et Axios pour récupérer des données</p>
            </header>

            <div className="components-grid">
                <div className="component-card">
                    <div className="component-header">
                        <h2 className="component-title">Articles</h2>
                        <span className="api-badge">Fetch API</span>
                    </div>
                    <FetchData />
                </div>

                <div className="component-card">
                    <div className="component-header">
                        <h2 className="component-title">Utilisateurs</h2>
                        <span className="api-badge">Axios</span>
                    </div>
                    <AxiosData />
                </div>
            </div>
        </div>
    );
}

export default App;