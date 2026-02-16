import ValueTracker from './ValueTracker';
import './App.css';

function App() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <p>Введите данные</p>
        <div className="divider"></div>
      </header>

      <main>
        {/* Вызываем наш компонент с логикой */}
        <ValueTracker />
      </main>
    </div>
  );
}

export default App;