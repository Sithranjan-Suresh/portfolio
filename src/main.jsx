import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import './index.css'
import Casino from './preview/casino/Casino.jsx'

// The casino design is the main portfolio. The diner-menu version
// is kept at /diner for reference and is not linked from the main site.
// /original was the first one-page site and now redirects home.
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
