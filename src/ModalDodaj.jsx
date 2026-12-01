import { useState } from 'react'

function ModalDodaj({ dodajProdukt, zamknij }) {
  const [sku, setSku] = useState('')
  const [nazwa, setNazwa] = useState('')
  const [cena, setCena] = useState('')
  const [jednostka, setJednostka] = useState('szt')
  const [poziomMin, setPoziomMin] = useState('')
  const [blad, setBlad] = useState('')

  function zapisz(e) {
    e.preventDefault()

    if (sku.trim() === '' || nazwa.trim() === '') {
      setBlad('Podaj SKU i nazwę')
      return
    }
    if (cena === '' || Number(cena) < 0) {
      setBlad('Podaj poprawną cenę')
      return
    }

    dodajProdukt({
      sku: sku.trim(),
      nazwa: nazwa.trim(),
      cena: Number(cena),
      jednostka: jednostka,
      ilosc: 0,
      poziomMin: Number(poziomMin) || 0
    })
    zamknij()
  }

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Nowy produkt</h5>
            <button className="btn-close" onClick={zamknij}></button>
          </div>
          <div className="modal-body">
            {blad && <div className="alert alert-danger">{blad}</div>}
            <form onSubmit={zapisz}>
              <div className="mb-3">
                <label className="form-label">SKU (symbol)</label>
                <input className="form-control" value={sku} onChange={e => setSku(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Nazwa</label>
                <input className="form-control" value={nazwa} onChange={e => setNazwa(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Cena (zł)</label>
                <input className="form-control" type="number" value={cena} onChange={e => setCena(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Jednostka</label>
                <select className="form-select" value={jednostka} onChange={e => setJednostka(e.target.value)}>
                  <option value="szt">szt</option>
                  <option value="ml">ml</option>
                  <option value="m">m</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Poziom minimalny</label>
                <input className="form-control" type="number" value={poziomMin} onChange={e => setPoziomMin(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-success w-100">Dodaj</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModalDodaj
