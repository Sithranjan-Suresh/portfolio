import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import './index.css'
import Casino from './preview/casino/Casino.jsx'

// The casino design is the main portfolio. The diner-menu version
// is kept at /diner for reference and is not linked from the main site. The
// first one-page site (App.jsx) had outdated copy, so /original goes home.
const Diner = lazy(() => import('./preview/diner/Diner.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/diner/*" element={<Diner />} />
          <Route path="/original" element={<Navigate to="/" replace />} />
          <Route path="/*" element={<Casino />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
