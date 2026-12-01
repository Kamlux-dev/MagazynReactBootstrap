import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import dane from './Dane'
import Magazyn from './Magazyn'
import Produkt from './Produkt'
import Operacje from './Operacje'
import Logowanie from './Logowanie'

function App() {
  const [produkty, setProdukty] = useState(dane)
  const [operacje, setOperacje] = useState([])
  const [zalogowany, setZalogowany] = useState(false)

  //dodaje sztuki do stanu
  function przyjmij(id, ilosc) {
    setProdukty(produkty.map(p => p.id === id ? { ...p, ilosc: p.ilosc + ilosc } : p))
    dopiszOperacje('Przyjęcie', id, ilosc)
  }

  //odejmuje sztuki ze stanu
  function wydaj(id, ilosc) {
    setProdukty(produkty.map(p => p.id === id ? { ...p, ilosc: p.ilosc - ilosc } : p))
    dopiszOperacje('Wydanie', id, ilosc)
  }

  //wpis do historii operacji
  function dopiszOperacje(typ, produktId, ilosc) {
    const produkt = produkty.find(p => p.id === produktId)
    const wpis = {
      id: Date.now(),
      typ: typ,
      nazwa: produkt.nazwa,
      ilosc: ilosc,
      data: new Date().toLocaleString()
    }
    setOperacje([wpis, ...operacje])
  }

  // Usuwa produkt (tylko gdy ilosc === 0)
  function usunProdukt(id) {
    setProdukty(produkty.filter(p => p.id !== id))
  }

  function dodajProdukt(nowy) {
    setProdukty([...produkty, { ...nowy, id: Date.now() }])
  }

  if (!zalogowany) {
    return <Logowanie onZaloguj={() => setZalogowany(true)} />
  }

  return (
    <>
      <nav className="navbar navbar-expand px-4 pasek">
        <span className="navbar-brand">Magazyn</span>
        <div className="navbar-nav me-auto">
          <Link className="nav-link" to="/">Stan magazynu</Link>
          <Link className="nav-link" to="/operacje">Historia operacji</Link>
        </div>
        <button className="btn btn-sm btn-dark" onClick={() => setZalogowany(false)}>Wyloguj</button>
      </nav>

      <Routes>
        <Route path="/" element={
          <Magazyn
            produkty={produkty}
            operacje={operacje}
            przyjmij={przyjmij}
            wydaj={wydaj}
            usunProdukt={usunProdukt}
            dodajProdukt={dodajProdukt}
          />
        } />
        <Route path="/produkty/:id" element={<Produkt produkty={produkty} />} />
        <Route path="/operacje" element={<Operacje operacje={operacje} />} />
      </Routes>
    </>
  )
}

export default App
