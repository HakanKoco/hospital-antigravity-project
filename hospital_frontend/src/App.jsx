import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [doctors, setDoctors] = useState([])

  // Backend'den doktorları çek
  useEffect(() => {
    axios.get('http://127.0.0.1:3000/doctors')
      .then(response => {
        setDoctors(response.data)
      })
      .catch(error => console.error("Hata:", error))
  }, [])

  // Gravity Efekti (Basit Simülasyon)
  const startGravity = () => {
    const elements = document.querySelectorAll('.gravity-item');
    elements.forEach(el => {
      el.style.transition = "all 1s ease";
      el.style.transform = `translate(${Math.random() * 50 - 25}px, ${window.innerHeight - 100}px) rotate(${Math.random() * 360}deg)`;
    });
    alert("Yerçekimi bozuluyor! (Google Antigravity Modu)");
  };

  return (
    <div className="container">
      <h1 className="gravity-item">🏥 Hastane Yönetim Sistemi</h1>
      <button onClick={startGravity} style={{padding: '10px 20px', fontSize: '16px', cursor: 'pointer', marginBottom: '20px'}}>
        Google Antigravity Başlat 🚀
      </button>

      <div className="doctor-list">
        <h2 className="gravity-item">Doktorlarımız</h2>
        {doctors.map(doctor => (
          <div key={doctor.id} className="card gravity-item" style={{border: '1px solid #ccc', margin: '10px', padding: '10px', borderRadius: '8px', background: '#f9f9f9'}}>
            <h3>{doctor.name}</h3>
            <p>{doctor.branch}</p>
            <button>Randevu Al</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
