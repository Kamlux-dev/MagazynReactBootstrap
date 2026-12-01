import { useState } from 'react'

function Logowanie({ onZaloguj }) {
  const [login, setLogin] = useState('')
  const [haslo, setHaslo] = useState('')
  const [blad, setBlad] = useState('')

  function zaloguj(e) {
    e.preventDefault()

    if (login === 'admin' && haslo === 'admin') {
      onZaloguj()
    } else {
      setBlad('Błędny login lub hasło')
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h1 className="text-center mb-4">Magazyn</h1>
      <div className="card">
        <div className="card-header">Logowanie</div>
        <div className="card-body">
          {blad && <div className="alert alert-danger">{blad}</div>}
          <form onSubmit={zaloguj}>
            <div className="mb-3">
              <label className="form-label">Login</label>
              <input className="form-control" value={login} onChange={e => setLogin(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Hasło</label>
              <input className="form-control" type="password" value={haslo} onChange={e => setHaslo(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary w-100">Zaloguj</button>
          </form>
        </div>
      </div>
      <p className="text-center text-muted mt-3">Dane do logowania: admin / admin</p>
    </div>
  )
}

export default Logowanie
