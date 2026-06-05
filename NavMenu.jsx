import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getSubjects } from "./api"

function NavMenu() {
  const [subjects, setSubjects] = useState([])

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const data = await getSubjects()
        setSubjects(data)
      } catch (error) {
        console.error('Failed to load SCP subjects', error)
      }
    }
    fetchSubjects()
  }, [])

  return (
    <div className="nav-menu">
      <h2 className="h5">Browse SCP Subjects</h2>
      <ul className="nav flex-column">
        {subjects.map((subject) => (
          <li className="nav-item" key={subject.id}>
            <Link className="nav-link text-decoration-none" to={`/model/${subject.id}`}>
              {subject.item}
            </Link>
          </li>
        ))}
        <li className="nav-item mt-3">
          <Link className="btn btn-primary btn-sm w-100" to="/admin">
            Open Admin Panel
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default NavMenu
