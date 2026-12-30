import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import {
  BrowserRouter,
  Route,
  Routes,
} from 'react-router-dom'
import { ConversionAnalytics } from './components/ConversionAnalytics'
import { Layout } from './components/Layout'
import { CancelPage } from './pages/CancelPage'
import { CoachesPage } from './pages/CoachesPage'
import { CommunityPage } from './pages/CommunityPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { LocationPage } from './pages/LocationPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { SchedulePage } from './pages/SchedulePage'
import { ServiceLandingPage } from './pages/ServiceLandingPage'
import { ServicesPage } from './pages/ServicesPage'

export function AppRoutes() {
  return (
    <>
      <ConversionAnalytics />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/group-fitness-wylie-tx"
            element={<ServiceLandingPage slug="group-fitness-wylie-tx" />}
          />
          <Route
            path="/functional-fitness-wylie-tx"
            element={<ServiceLandingPage slug="functional-fitness-wylie-tx" />}
          />
          <Route path="/coaches" element={<CoachesPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cancel" element={<CancelPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Analytics />
      <SpeedInsights />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
