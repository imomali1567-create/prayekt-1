import { useEffect, useState } from 'react'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

function UsersList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(USERS_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        return res.json()
      })
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Server xatoligi:', err)
        setError(`Ma'lumot olishda xatolik: ${err.message}`)
        setLoading(false)
      })
  }, [])

  return (
    <section className="users-section" aria-label="Foydalanuvchilar ro'yxati">
      <div className="users-section__header">
        <h2>Foydalanuvchilar ({users.length})</h2>
        <p className="app__subtitle">
          <code>jsonplaceholder.typicode.com/users</code> dan <code>fetch</code> orqali yuklandi
        </p>
      </div>

      {loading && (
        <div className="users-loading" aria-live="polite">
          <p className="users-loading__text">Yuklanmoqda…</p>
          <div className="users-grid">
            {[1, 2, 3].map((item) => (
              <div key={item} className="user-card user-card--skeleton" aria-hidden="true">
                <div className="skeleton-line skeleton-line--title" />
                <div className="skeleton-line" />
                <div className="skeleton-line skeleton-line--short" />
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && error && (
        <div className="users-error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="users-grid">
          {users.map((user) => (
            <article key={user.id} className="user-card">
              <h3 className="user-card__name">{user.name}</h3>
              <p className="user-card__meta">
                <span className="game-card__label">Email:</span> {user.email}
              </p>
              <p className="user-card__meta">
                <span className="game-card__label">Shahar:</span> {user.address?.city}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default UsersList
