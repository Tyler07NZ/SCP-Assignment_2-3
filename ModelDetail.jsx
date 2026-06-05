import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { getSubject } from "./api"

function ModelDetail() {
  const { id } = useParams()
  const [subject, setSubject] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadSubject = async () => {
      try {
        const data = await getSubject(id)
        setSubject(data)
      } catch (err) {
        setError(err.message)
      }
    }

    loadSubject()
  }, [id])

  if (error) {
    return (
      <div className="alert alert-danger">
        Something went wrong while loading this SCP entry: {error}
      </div>
    )
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        {subject ? (
          <>
            <h1 className="card-title">{subject.item}</h1>
            <h5 className="text-secondary mb-3">
              Classification: {subject.class}
            </h5>

            <section className="mb-4">
              <h3 className="h6">Containment Procedures</h3>
              <p>{subject.containment}</p>
            </section>

            <section>
              <h3 className="h6">Description</h3>
              <p>{subject.description}</p>
            </section>
          </>
        ) : (
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading SCP file…</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ModelDetail
