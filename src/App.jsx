import './App.css'
import Counter from './components/counter'
import { useState } from 'react'

function App() {
  const [players, setPlayers] = useState([
    "Flavio",
    "Sergio",
    "Lucio",
    "papà"
  ]);

  const [edit, setEdit] = useState(false);
  const [editText, setEditText] = useState('');

  const handleEdit = () => {
    setEditText(players.join(', '));
    setEdit(true);
  };

  const handleSave = () => {
    const newPlayers = editText
      .split(',')
      .map(player => player.trim())
      .filter(player => player.length > 0);
    setPlayers(newPlayers);
    setEdit(false);
  };

  return (
    <>
      <main className="main">
        <h1 className="title">Gioco Caffè</h1>
          <div className="players">
          {players.map((player) => (
            <div className="player" key={player}>
              <Counter name={player} />
            </div>
          ))}
          </div>
          <p id="edit" onClick={handleEdit}>edit</p>
          {edit && (
            <div className="edit">
              <textarea 
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                placeholder="Player names separated by commas"
                rows="3"
                cols="40"
              />
              <button onClick={handleSave}>save</button>
            </div>
          )}
      </main>
    </>
  )
}

export default App
