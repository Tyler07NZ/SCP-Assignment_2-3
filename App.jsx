import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import NavMenu from "./NavMenu"
import AdminPanel from "./AdminPanel"
import ModelDetail from "./ModelDetail"

function App() {
  return (
    <Router>
      <div className="container py-4">
        {/* Header */}
        <header className="mb-5">
          <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between gap-4">
            <div>
              <h1 className="display-5 mb-2">SCP Foundation Subjects</h1>
              <p className="text-muted mb-0">
                Click on one of the 20 SCP entries to view its containment procedures and description on the right.
              </p>
            </div>

            <NavMenu />
          </div>
        </header>

        {/* Main Content */}
        <main>
          <Routes>
            {/* Home / Landing Page */}
            <Route
              path="/"
              element={
                <div className="card shadow-lg">
                  <div className="card-body">
                    <h2 className="card-title mb-3">
                      Welcome to the SCP Admin Interface
                    </h2>

                    <p className="card-text mb-3">
                      Use the navigation menu to browse SCP subjects, inspect
                      individual files, or open the Admin Panel to create,
                      update, or remove entries.
                    </p>

                    <div className="alert mb-0" role="alert">
                      <strong> Powered by:</strong> Supabase REST API,
                      React 19, Vite, Bootstrap 5, and custom SCP‑themed UI
                      components.
                    </div>
                  </div>
                </div>
              }
            />

            {/* SCP Detail Page */}
            <Route path="/model/:id" element={<ModelDetail />} />

            {/* Admin Panel */}
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
