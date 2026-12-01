import { useParams, Link } from 'react-router-dom'

function Produkt({ produkty }) {
  const { id } = useParams()
  const produkt = produkty.find(p => p.id === Number(id))

  if (!produkt) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning">Nie znaleziono produktu.</div>
        <Link to="/" className="btn btn-primary">Powrót</Link>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <h1 className={produkt.ilosc <= produkt.poziomMin ? 'niski-stan' : ''}>{produkt.nazwa}</h1>
      <div className="card" style={{ maxWidth: '400px' }}>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">SKU: {produkt.sku}</li>
          <li className="list-group-item">Cena: {produkt.cena} zł/{produkt.jednostka}</li>
          <li className="list-group-item">Jednostka: {produkt.jednostka}</li>
          <li className="list-group-item">
            Stan: {produkt.ilosc} {produkt.jednostka}
          </li>
          <li className="list-group-item">Poziom minimalny: {produkt.poziomMin} {produkt.jednostka}</li>
        </ul>
      </div>
      <Link to="/" className="btn btn-primary mt-3">Powrót</Link>
    </div>
  )
}

export default Produkt
