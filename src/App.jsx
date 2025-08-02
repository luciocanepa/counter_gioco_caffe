import './App.css'
import Counter from './components/counter'
import { useState, useEffect, useRef } from 'react'

function App() {
  const [players, setPlayers] = useState([]);
  const [edit, setEdit] = useState(false);
  const [editText, setEditText] = useState('');
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      const savedPlayers = localStorage.getItem('giocoCaffePlayers');
      if (savedPlayers) {
        setPlayers(JSON.parse(savedPlayers));
      }
      isInitialMount.current = false;
    } else {
      localStorage.setItem('giocoCaffePlayers', JSON.stringify(players));
    }
  }, [players]);

  const handleEdit = () => {
    setEditText(players.map(p => p.name).join(', '));
    setEdit(true);
  };

  const handleSave = () => {
    const newPlayerNames = editText
      .split(',')
      .map(player => player.trim())
      .filter(player => player.length > 0);
    
    const newPlayers = newPlayerNames.map(name => {
      const existingPlayer = players.find(p => p.name === name);
      return existingPlayer || { name, count: 0 };
    });
    
    setPlayers(newPlayers);
    setEdit(false);
  };

  const handleReset = () => {
    setPlayers(players.map(player => ({ ...player, count: 0 })));
  };

  const updatePlayerCount = (playerName, newCount) => {
    setPlayers(players.map(player => 
      player.name === playerName 
        ? { ...player, count: newCount }
        : player
    ));
  };

  const handleClear = () => {
    setEditText('');
    setPlayers([]);
  };

  return (
    <>
      <main className="main">
        <h1 className="title">Gioco Caffè</h1>
          <div className="players">
          {players.map((player) => (
            <div className="player" key={player.name}>
              <Counter 
                name={player.name} 
                count={player.count}
                onCountChange={updatePlayerCount}
              />
            </div>
          ))}
          </div>
          <button id="edit" onClick={handleEdit}>edit</button>
          <button id="reset" onClick={handleReset}>reset count</button>
          {edit && (
            <div className="edit">
              <button id="close" onClick={() => setEdit(false)}>x</button>
              <textarea 
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                placeholder="Player names separated by commas"
                rows="3"
                cols="40"
              />
              <div className="edit-buttons">
                <button onClick={handleSave}>save</button>
                <button onClick={() => handleClear()}>clear</button>
              </div>
            </div>
          )}
      </main>
    </>
  )
}

export default App
