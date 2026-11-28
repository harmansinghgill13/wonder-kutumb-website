import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AboutPage from './AboutPage.jsx'
import ProjectOverviewPage from './ProjectOverviewPage.jsx'
import FloorPlansPage from './FloorPlansPage.jsx'
import AmenitiesPage from './AmenitiesPage.jsx'
import LocationPage from './LocationPage.jsx'
import GalleryPage from './GalleryPage.jsx'
import PricingPage from './PricingPage.jsx'
import ConstructionStatusPage from './ConstructionStatusPage.jsx'
import TestimonialsPage from './TestimonialsPage.jsx'
import FAQsPage from './FAQsPage.jsx'
import ContactPage from './ContactPage.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/overview" element={<ProjectOverviewPage />} />
        <Route path="/floorplans" element={<FloorPlansPage />} />
        <Route path="/amenities" element={<AmenitiesPage />} />
        <Route path="/location" element={<LocationPage />} />
        <Route path="/gallery" element={<GalleryPage />} /> 
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/construction" element={<ConstructionStatusPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/faqs" element={<FAQsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)