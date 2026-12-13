import { MotionConfig } from 'framer-motion'
import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'

const HomePage = lazy(() => import('./pages/HomePage'))
const DecorateTreePage = lazy(() => import('./pages/DecorateTreePage'))
const AdventCalendarPage = lazy(() => import('./pages/AdventCalendarPage'))
const CatchGiftsPage = lazy(() => import('./pages/CatchGiftsPage'))
const SecretGiftPage = lazy(() => import('./pages/SecretGiftPage'))
const WishCardPage = lazy(() => import('./pages/WishCardPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="tree" element={<DecorateTreePage />} />
            <Route path="advent" element={<AdventCalendarPage />} />
            <Route path="game" element={<CatchGiftsPage />} />
            <Route path="gift" element={<SecretGiftPage />} />
            <Route path="card" element={<WishCardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
