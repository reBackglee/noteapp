import { useState } from 'react';
import './index.css';

function App() {
  // Kullanıcının seçebileceği renk paleti
  const colors = [
    { name: 'Red', value: '#ffcdd2' },
    { name: 'Purple', value: '#e1bee7' },
    { name: 'Blue', value: '#bbdefb' },
    { name: 'Green', value: '#c8e6c9' },
    { name: 'Yellow', value: '#fff9c4' },
  ];

  // 1. STATE: Tüm notların listesi
  const [notes, setNotes] = useState([]);

  // 2. STATE: Yeni eklenecek notun durumu (Metin ve Renk)
  const [noteForm, setNoteForm] = useState({
    text: '',
    color: colors[0].value // Başlangıç rengi (Kırmızımsı)
  });

  // 3. STATE: Arama filtresi
  const [filterText, setFilterText] = useState('');

  // Not Ekleme Fonksiyonu
  const addNote = () => {
    if (noteForm.text.trim() === '') return; // Boş not eklenmesin

    const newNoteObj = {
      id: Date.now(), // Benzersiz ID
      text: noteForm.text,
      color: noteForm.color,
    };

    setNotes([...notes, newNoteObj]); // Listeye ekle
    setNoteForm({ ...noteForm, text: '' }); // Sadece inputu temizle, renk kalsın
  };

  // Filtreleme Mantığı (Case insensitive - Büyük/küçük harf duyarsız)
  const filteredNotes = notes.filter((item) => 
    item.text.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="app-title">NotesApp</h1>

      {/* ARAMA BÖLÜMÜ */}
      <input 
        className="search-input"
        placeholder="Notlarda ara..."
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
      />

      {/* NOT EKLEME ALANI */}
      <div className="input-area" style={{ backgroundColor: noteForm.color }}>
        <textarea
          placeholder="Notunuzu buraya yazın..."
          value={noteForm.text}
          onChange={(e) => setNoteForm({ ...noteForm, text: e.target.value })}
        />
        
        <div className="footer-area">
          {/* Renk Seçimi */}
          <div className="color-selector">
            {colors.map((c) => (
              <button
                key={c.name}
                className={`color-btn ${noteForm.color === c.value ? 'selected' : ''}`}
                style={{ backgroundColor: c.value }}
                onClick={() => setNoteForm({ ...noteForm, color: c.value })}
              />
            ))}
          </div>

          <button className="add-btn" onClick={addNote}>
            Ekle
          </button>
        </div>
      </div>

      {/* NOTLAR LİSTESİ */}
      <div className="notes-grid">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => (
            <div 
              key={note.id} 
              className="note-card" 
              style={{ backgroundColor: note.color }}
            >
              <p>{note.text}</p>
            </div>
          ))
        ) : (
          <p className="no-notes">
            {filterText ? "Sonuç bulunamadı..." : "Henüz not eklenmedi."}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;