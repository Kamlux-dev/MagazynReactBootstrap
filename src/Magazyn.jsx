import { useState } from 'react'
import { Link } from 'react-router-dom'
import ModalDodaj from './ModalDodaj'

function Magazyn({ produkty, operacje, przyjmij, wydaj, usunProdukt, dodajProdukt }) {
  const [typ, setTyp] = useState('Przyjęcie')
  const [wybranyId, setWybranyId] = useState('')
  const [ilosc, setIlosc] = useState('')
  const [blad, setBlad] = useState('')
  const [pokazModal, setPokazModal] = useState(false)

  // Produkty z niskim stanem (do wspólnego komunikatu pod listą)
  const niskie = produkty.filter(p => p.ilosc <= p.poziomMin)

  function zatwierdz(e) {
    e.preventDefault()

    if (wybranyId === '') {
      setBlad('Wybierz produkt')
      return
    }
    if (ilosc === '' || Number(ilosc) <= 0) {
      setBlad('Podaj poprawną ilość')
      return
    }

    const id = Number(wybranyId)
    const liczba = Number(ilosc)
    const produkt = produkty.find(p => p.id === id)

    if (typ === 'Wydanie' && liczba > produkt.ilosc) {
      setBlad('Nie można wydać - za mało sztuk w magazynie')
      return
    }

    if (typ === 'Przyjęcie') {
      przyjmij(id, liczba)
    } else {
      wydaj(id, liczba)
    }

    setBlad('')
    setIlosc('')
    setWybranyId('')
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Stan magazynu</h1>
        <button className="btn btn-primary" onClick={() => setPokazModal(true)}>Dodaj produkt</button>
      </div>

      <div className="row g-4">
        <div className="col-md-7">
          <ul className="list-group">
            {produkty.map(p => (
              <li key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong className={p.ilosc <= p.poziomMin ? 'niski-stan' : ''}>{p.nazwa}</strong> <span className="text-muted">({p.sku})</span><br />
                  Ilość: {p.ilosc} {p.jednostka}, cena: {p.cena} zł/{p.jednostka}
                </div>
                <div>
                  <Link to={'/produkty/' + p.id} className="btn btn-sm btn-primary me-2">Szczegóły</Link>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => usunProdukt(p.id)}
                    disabled={p.ilosc !== 0}
                  >
                    Usuń
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {niskie.length > 0 && (
            <p className="mt-3">
              <span className="badge bg-danger me-2">Niski stan</span>
              {niskie.map(p => p.nazwa).join(', ')}
            </p>
          )}
        </div>

        <div className="col-md-5">
          <div className="card">
            <div className="card-header">Operacja magazynowa</div>
            <div className="card-body">
              {blad && <div className="alert alert-danger">{blad}</div>}
              <form onSubmit={zatwierdz}>
                <div className="mb-3">
                  <label className="form-label">Typ operacji</label>
                  <select className="form-select" value={typ} onChange={e => setTyp(e.target.value)}>
                    <option value="Przyjęcie">Przyjęcie</option>
                    <option value="Wydanie">Wydanie</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Produkt</label>
                  <select className="form-select" value={wybranyId} onChange={e => setWybranyId(e.target.value)}>
                    <option value="">Wybierz produkt</option>
                    {produkty.map(p => (
                      <option key={p.id} value={p.id}>{p.nazwa} ({p.ilosc} {p.jednostka})</option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Ilość</label>
                  <input className="form-control" type="number" value={ilosc} onChange={e => setIlosc(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary w-100">Zatwierdź</button>
              </form>
            </div>
          </div>
          
          <div className="card mt-4">
            <div className="card-header">Ostatnie operacje</div>
            <ul className="list-group list-group-flush">
              {operacje.length === 0 && <li className="list-group-item text-muted">Brak operacji</li>}
              {operacje.slice(0, 5).map(o => (
                <li key={o.id} className="list-group-item">
                  {o.typ}: {o.nazwa} - {o.ilosc} szt. <span className="text-muted">({o.data})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {pokazModal && <ModalDodaj dodajProdukt={dodajProdukt} zamknij={() => setPokazModal(false)} />}
    </div>
  )
}

export default Magazyn
