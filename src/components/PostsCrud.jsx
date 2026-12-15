import { useState } from 'react'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

function PostsCrud() {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [editTitle, setEditTitle] = useState('Yangilangan sarlavha')
  const [postResponse, setPostResponse] = useState(null)
  const [putResponse, setPutResponse] = useState(null)
  const [deleteResponse, setDeleteResponse] = useState(null)
  const [loadingAction, setLoadingAction] = useState('')
  const [error, setError] = useState('')

  async function handleCreatePost(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedBody = body.trim()
    if (!trimmedTitle || !trimmedBody) {
      setError('Sarlavha va matnni kiriting')
      return
    }

    setLoadingAction('POST')
    setError('')
    try {
      const response = await fetch(POSTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: trimmedTitle,
          body: trimmedBody,
          userId: 1,
        }),
      })
      const data = await response.json()
      setPostResponse({
        status: response.status,
        id: data.id,
        data,
      })
    } catch (err) {
      setError(`POST xatoligi: ${err.message}`)
    } finally {
      setLoadingAction('')
    }
  }

  async function handleUpdatePost() {
    const trimmedEdit = editTitle.trim()
    if (!trimmedEdit) {
      setError('Yangi sarlavhani kiriting')
      return
    }

    setLoadingAction('PUT')
    setError('')
    try {
      const response = await fetch(`${POSTS_URL}/1`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: 1,
          title: trimmedEdit,
          body: body.trim() || 'Tahrirlangan matn',
          userId: 1,
        }),
      })
      const data = await response.json()
      setPutResponse({
        status: response.status,
        data,
      })
    } catch (err) {
      setError(`PUT xatoligi: ${err.message}`)
    } finally {
      setLoadingAction('')
    }
  }

  async function handleDeletePost() {
    setLoadingAction('DELETE')
    setError('')
    try {
      const response = await fetch(`${POSTS_URL}/1`, {
        method: 'DELETE',
      })
      setDeleteResponse({
        status: response.status,
      })
    } catch (err) {
      setError(`DELETE xatoligi: ${err.message}`)
    } finally {
      setLoadingAction('')
    }
  }

  return (
    <section className="posts-section" aria-label="POST PUT DELETE amaliyoti">
      <header className="app__header">
        <span className="app__badge">9-dars · API bilan ishlash</span>
        <h1>POST, PUT, DELETE</h1>
        <p className="app__subtitle">
          <code>jsonplaceholder.typicode.com/posts</code> serveriga so‘rov yuborish
        </p>
      </header>

      <div className="posts-controls">
        <form className="posts-form" onSubmit={handleCreatePost}>
          <input
            type="text"
            className="add-form__input"
            placeholder="Post sarlavhasi"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="posts-form__textarea"
            placeholder="Post matni"
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <button
            type="submit"
            className="add-form__submit"
            disabled={loadingAction === 'POST'}
          >
            {loadingAction === 'POST' ? 'Yuborilmoqda...' : 'POST yuborish'}
          </button>
        </form>

        <div className="posts-actions">
          <div className="posts-put-row">
            <input
              type="text"
              className="add-form__input"
              placeholder="Yangi sarlavha (PUT /posts/1)"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              aria-label="Yangi sarlavha"
            />
            <button
              type="button"
              className="filter-btn"
              onClick={handleUpdatePost}
              disabled={loadingAction === 'PUT'}
            >
              {loadingAction === 'PUT' ? 'Yangilanmoqda...' : 'Tahrirlash'}
            </button>
          </div>

          <button
            type="button"
            className="posts-delete-btn"
            onClick={handleDeletePost}
            disabled={loadingAction === 'DELETE'}
          >
            {loadingAction === 'DELETE' ? "O'chirilmoqda..." : "O'chirish"}
          </button>
        </div>

        {error && (
          <p className="add-form__error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="posts-results">
        <article className="result-card">
          <h3>1. POST /posts</h3>
          {postResponse ? (
            <>
              <p className="result-card__status">Status: {postResponse.status}</p>
              <p className="result-card__meta">Yaratilgan ID: {postResponse.id}</p>
              <pre className="result-card__json">
                {JSON.stringify(postResponse.data, null, 2)}
              </pre>
            </>
          ) : (
            <p className="result-card__empty">Hali POST yuborilmadi</p>
          )}
        </article>

        <article className="result-card">
          <h3>2. PUT /posts/1</h3>
          {putResponse ? (
            <>
              <p className="result-card__status">Status: {putResponse.status}</p>
              <pre className="result-card__json">
                {JSON.stringify(putResponse.data, null, 2)}
              </pre>
            </>
          ) : (
            <p className="result-card__empty">Hali Tahrirlash bosilmadi</p>
          )}
        </article>

        <article className="result-card">
          <h3>3. DELETE /posts/1</h3>
          {deleteResponse ? (
            <>
              <p className="result-card__status">Status: {deleteResponse.status}</p>
              <p className="result-card__meta">Post #1 muvaffaqiyatli o‘chirildi</p>
            </>
          ) : (
            <p className="result-card__empty">Hali O‘chirish bosilmadi</p>
          )}
        </article>
      </div>
    </section>
  )
}

export default PostsCrud
