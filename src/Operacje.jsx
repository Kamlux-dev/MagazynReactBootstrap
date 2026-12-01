import { useState } from 'react'
import { Link } from 'react-router-dom'

function Operacje({ operacje }) {
  const [filtr, setFiltr] = useState('Wszystkie')

  const widoczne = filtr === 'Wszystkie' ? operacje : operacje.filter(o => o.typ === filtr)

  return (
    <div className="container mt-4">
      <h1>Historia operacji</h1>

      <div className="mb-3" style={{ maxWidth: '250px' }}>
        <select className="form-select" value={filtr} onChange={e => setFiltr(e.target.value)}>
          <option value="Wszystkie">Wszystkie</option>
          <option value="Przyjęcie">Tylko przyjęcia</option>
          <option value="Wydanie">Tylko wydania</option>
        </select>
      </div>

      {widoczne.length === 0 ? (
        <p className="text-muted">Brak operacji.</p>
      ) : (
        <ul className="list-group">
          {widoczne.map(o => (
            <li key={o.id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>
                <span className={o.typ === 'Przyjęcie' ? 'badge bg-success me-2' : 'badge bg-warning text-dark me-2'}>
                  {o.typ}
                </span>
                {o.nazwa} - {o.ilosc} szt.
              </span>
              <span className="text-muted">{o.data}</span>
            </li>
          ))}
        </ul>
      )}

      <Link to="/" className="btn btn-primary mt-3">Powrót</Link>
    </div>
  )
}

export default Operacje
