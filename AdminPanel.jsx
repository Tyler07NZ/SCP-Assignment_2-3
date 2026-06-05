import { useEffect, useState } from "react"
import { createSubject, deleteSubject, getSubjects, updateSubject } from "./api"

const emptySubject = {
  item: "",
  class: "",
  description: "",
  containment: ""
}

function AdminPanel() {
  const [subjects, setSubjects] = useState([])
  const [newSubject, setNewSubject] = useState(emptySubject)
  const [editSubject, setEditSubject] = useState(null)
  const [error, setError] = useState(null)

  // Load all SCP subjects from the API
  const loadSubjects = async () => {
    try {
      const data = await getSubjects()
      setSubjects(data)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    loadSubjects()
  }, [])

  // Add a new SCP entry
  const addSubject = async () => {
    try {
      await createSubject(newSubject)
      setNewSubject(emptySubject)
      await loadSubjects()
    } catch (err) {
      setError(err.message)
    }
  }

  // Delete an SCP entry
  const removeSubject = async (id) => {
    try {
      await deleteSubject(id)
      await loadSubjects()
    } catch (err) {
      setError(err.message)
    }
  }

  // Begin editing an SCP entry
  const startEditing = (subject) => {
    setEditSubject(subject)
  }

  // Save changes to an SCP entry
  const saveEdit = async () => {
    if (!editSubject) return

    try {
      await updateSubject(editSubject.id, {
        item: editSubject.item,
        class: editSubject.class,
        description: editSubject.description,
        containment: editSubject.containment
      })

      setEditSubject(null)
      await loadSubjects()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="row g-4">
      {/* Existing SCP Subjects */}
      <div className="col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 mb-0">Admin Panel</h2>
              <span className="badge bg-secondary">{subjects.length} Subjects</span>
            </div>

            {error && <div className="alert alert-danger">Error: {error}</div>}

            <div className="list-group">
              {subjects.map((subject) => (
                <div
                  key={subject.id}
                  className="list-group-item list-group-item-action d-flex flex-column gap-2"
                >
                  {editSubject && editSubject.id === subject.id ? (
                    // Editing Mode
                    <div className="row g-3">
                      <div className="col-12">
                        <input
                          className="form-control"
                          value={editSubject.item}
                          onChange={(e) =>
                            setEditSubject({ ...editSubject, item: e.target.value })
                          }
                          placeholder="Item"
                        />
                      </div>

                      <div className="col-md-6">
                        <input
                          className="form-control"
                          value={editSubject.class}
                          onChange={(e) =>
                            setEditSubject({ ...editSubject, class: e.target.value })
                          }
                          placeholder="Class"
                        />
                      </div>

                      <div className="col-md-6">
                        <input
                          className="form-control"
                          value={editSubject.containment}
                          onChange={(e) =>
                            setEditSubject({ ...editSubject, containment: e.target.value })
                          }
                          placeholder="Containment"
                        />
                      </div>

                      <div className="col-12">
                        <textarea
                          className="form-control"
                          value={editSubject.description}
                          onChange={(e) =>
                            setEditSubject({ ...editSubject, description: e.target.value })
                          }
                          placeholder="Description"
                          rows="3"
                        />
                      </div>

                      <div className="col-12 d-flex gap-2">
                        <button className="btn btn-success btn-sm" onClick={saveEdit}>
                          Save
                        </button>
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => setEditSubject(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Display Mode
                    <div className="d-flex flex-column gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <strong>{subject.item}</strong>
                          <div className="text-muted">Class: {subject.class}</div>
                        </div>

                        <div className="btn-group" role="group">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => startEditing(subject)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => removeSubject(subject.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="text-muted small">{subject.containment}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add New SCP Subject */}
      <div className="col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h5">Add New SCP Subject</h2>

            <div className="mb-3">
              <label className="form-label">Item</label>
              <input
                className="form-control"
                value={newSubject.item}
                onChange={(e) =>
                  setNewSubject({ ...newSubject, item: e.target.value })
                }
                placeholder="SCP-XXX"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Class</label>
              <input
                className="form-control"
                value={newSubject.class}
                onChange={(e) =>
                  setNewSubject({ ...newSubject, class: e.target.value })
                }
                placeholder="Euclid, Safe, Keter"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Containment</label>
              <input
                className="form-control"
                value={newSubject.containment}
                onChange={(e) =>
                  setNewSubject({ ...newSubject, containment: e.target.value })
                }
                placeholder="Containment procedure summary"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                value={newSubject.description}
                onChange={(e) =>
                  setNewSubject({ ...newSubject, description: e.target.value })
                }
                placeholder="Short description of SCP subject"
                rows="4"
              />
            </div>

            <button className="btn btn-primary" onClick={addSubject}>
              Add Subject
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
