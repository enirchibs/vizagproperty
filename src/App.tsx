import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { SearchProvider } from './contexts/SearchContext'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ProtectedRoute } from './components/ProtectedRoute'
import { UsernameModal } from './components/UsernameModal'
import { HomePage } from './pages/HomePage'

// Wrapper to handle ChunkLoadErrors after deployments
const lazyWithRetry = (componentImport: () => Promise<any>) =>
  lazy(async () => {
    try {
      return await componentImport()
    } catch (error: any) {
      // If it's a chunk load error, refresh the page to get the new hashes
      if (error && (error.name === 'ChunkLoadError' || String(error.message).includes('fetch') || String(error.message).includes('dynamically imported module'))) {
        window.location.reload()
      }
      throw error
    }
  })

// The chat widget isn't needed for the first paint; load it separately and never let it break the page.
const ChatBot = lazy(() =>
  import('./components/ChatBot')
    .then(m => ({ default: m.ChatBot }))
    .catch(() => ({ default: () => null }))
)

const LoginPage = lazyWithRetry(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })))
const PropertiesPage = lazyWithRetry(() => import('./pages/PropertiesPage').then(m => ({ default: m.PropertiesPage })))
const PropertyDetailsPage = lazyWithRetry(() => import('./pages/PropertyDetailsPage').then(m => ({ default: m.PropertyDetailsPage })))
const DashboardPage = lazyWithRetry(() => import('./pages/DashboardPage').then(m => ({ default: m.DashboardPage })))
const AddPropertyPage = lazyWithRetry(() => import('./pages/AddPropertyPage').then(m => ({ default: m.AddPropertyPage })))
const RecommendationsPage = lazyWithRetry(() => import('./pages/RecommendationsPage').then(m => ({ default: m.RecommendationsPage })))
const MadhurawadaPage = lazyWithRetry(() => import('./pages/MadhurawadaPage').then(m => ({ default: m.MadhurawadaPage })))
const YendadaPage = lazyWithRetry(() => import('./pages/YendadaPage').then(m => ({ default: m.YendadaPage })))
const PMPalemPage = lazyWithRetry(() => import('./pages/PMPalemPage').then(m => ({ default: m.PMPalemPage })))
const MVPColonyPage = lazyWithRetry(() => import('./pages/MVPColonyPage').then(m => ({ default: m.MVPColonyPage })))
const GajuwakaPage = lazyWithRetry(() => import('./pages/GajuwakaPage').then(m => ({ default: m.GajuwakaPage })))
const VMRDAApprovedPlotsPage = lazyWithRetry(() => import('./pages/VMRDAApprovedPlotsPage'))
const ResidentialPropertyPage = lazyWithRetry(() => import('./pages/ResidentialPropertyPage'))
const FlatsForSalePage = lazyWithRetry(() => import('./pages/FlatsForSalePage'))
const VillasPage = lazyWithRetry(() => import('./pages/VillasPage'))
const FlatsForRentPage = lazyWithRetry(() => import('./pages/FlatsForRentPage'))
const PGHostelsPage = lazyWithRetry(() => import('./pages/PGHostelsPage'))
const GatedCommunityPlotsPage = lazyWithRetry(() => import('./pages/GatedCommunityPlotsPage'))
const MyListingsPage = lazyWithRetry(() => import('./pages/MyListingsPage').then(m => ({ default: m.MyListingsPage })))
const AdminDashboardPage = lazyWithRetry(() => import('./pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })))
const AdminPropertiesPage = lazyWithRetry(() => import('./pages/AdminPropertiesPage').then(m => ({ default: m.AdminPropertiesPage })))
const EditPropertyPage = lazyWithRetry(() => import('./pages/EditPropertyPage').then(m => ({ default: m.EditPropertyPage })))
const SearchPage = lazyWithRetry(() => import('./pages/SearchPage').then(m => ({ default: m.SearchPage })))
const MobileSearchPage = lazyWithRetry(() => import('./pages/MobileSearchPage').then(m => ({ default: m.MobileSearchPage })))
const AboutUsPage = lazyWithRetry(() => import('./pages/AboutUsPage').then(m => ({ default: m.AboutUsPage })))
const ContactUsPage = lazyWithRetry(() => import('./pages/ContactUsPage').then(m => ({ default: m.ContactUsPage })))
const PrivacyPolicyPage = lazyWithRetry(() => import('./pages/PrivacyPolicyPage').then(m => ({ default: m.PrivacyPolicyPage })))
const TermsAndConditionsPage = lazyWithRetry(() => import('./pages/TermsAndConditionsPage').then(m => ({ default: m.TermsAndConditionsPage })))
const DisclaimerPage = lazyWithRetry(() => import('./pages/DisclaimerPage').then(m => ({ default: m.DisclaimerPage })))
const PartnersPage = lazyWithRetry(() => import('./pages/PartnersPage').then(m => ({ default: m.PartnersPage })))
const AdminPartnersPage = lazyWithRetry(() => import('./pages/AdminPartnersPage').then(m => ({ default: m.AdminPartnersPage })))
const PartnerApplyPage = lazyWithRetry(() => import('./pages/partner/PartnerApplyPage').then(m => ({ default: m.PartnerApplyPage })))
const PartnerDashboardPage = lazyWithRetry(() => import('./pages/partner/PartnerDashboardPage').then(m => ({ default: m.PartnerDashboardPage })))
const PartnerReferralDetailsPage = lazyWithRetry(() => import('./pages/partner/PartnerReferralDetailsPage').then(m => ({ default: m.PartnerReferralDetailsPage })))
const AIAssistantPage = lazyWithRetry(() => import('./pages/AIAssistantPage').then(m => ({ default: m.AIAssistantPage })))
const NRIInvestmentPage = lazyWithRetry(() => import('./pages/NRIInvestmentPage').then(m => ({ default: m.NRIInvestmentPage })))
const LegalVerificationPage = lazyWithRetry(() => import('./pages/LegalVerificationPage').then(m => ({ default: m.LegalVerificationPage })))
const HomeLoanHubPage = lazyWithRetry(() => import('./pages/homeloans/HomeLoanHubPage').then(m => ({ default: m.HomeLoanHubPage })))
const CompareBanksPage = lazyWithRetry(() => import('./pages/homeloans/CompareBanksPage').then(m => ({ default: m.CompareBanksPage })))
const BankDetailsPage = lazyWithRetry(() => import('./pages/homeloans/BankDetailsPage').then(m => ({ default: m.BankDetailsPage })))
const EMICalculatorPage = lazyWithRetry(() => import('./pages/homeloans/calculators/EMICalculatorPage').then(m => ({ default: m.EMICalculatorPage })))
const EligibilityCalculatorPage = lazyWithRetry(() => import('./pages/homeloans/calculators/EligibilityCalculatorPage').then(m => ({ default: m.EligibilityCalculatorPage })))
const AffordabilityCalculatorPage = lazyWithRetry(() => import('./pages/homeloans/calculators/AffordabilityCalculatorPage').then(m => ({ default: m.AffordabilityCalculatorPage })))
const StampDutyCalculatorPage = lazyWithRetry(() => import('./pages/homeloans/calculators/StampDutyCalculatorPage').then(m => ({ default: m.StampDutyCalculatorPage })))
const DocumentChecklistPage = lazyWithRetry(() => import('./pages/homeloans/DocumentChecklistPage').then(m => ({ default: m.DocumentChecklistPage })))
const HubLandingPage = lazyWithRetry(() => import('./pages/seo/HubLandingPage').then(m => ({ default: m.HubLandingPage })))
const LocalityHubPage = lazyWithRetry(() => import('./pages/seo/LocalityHubPage').then(m => ({ default: m.LocalityHubPage })))
const PropertyPricesPage = lazyWithRetry(() => import('./pages/seo/PropertyPricesPage').then(m => ({ default: m.PropertyPricesPage })))
const LocalityDirectoryPage = lazyWithRetry(() => import('./pages/seo/LocalityDirectoryPage').then(m => ({ default: m.LocalityDirectoryPage })))
const NewProjectsPage = lazyWithRetry(() => import('./pages/seo/NewProjectsPage').then(m => ({ default: m.NewProjectsPage })))
const GuidesPage = lazyWithRetry(() => import('./pages/seo/GuidesPage').then(m => ({ default: m.GuidesPage })))
const VMRDAAuthorityPage = lazyWithRetry(() => import('./pages/seo/VMRDAAuthorityPage').then(m => ({ default: m.VMRDAAuthorityPage })))
const VMRDAMasterPlanPage = lazyWithRetry(() => import('./pages/seo/VMRDAMasterPlanPage').then(m => ({ default: m.VMRDAMasterPlanPage })))
const VMRDAMasterPlanLandUsePage = lazyWithRetry(() => import('./pages/seo/VMRDAMasterPlanLandUsePage').then(m => ({ default: m.VMRDAMasterPlanLandUsePage })))
const VMRDAMasterPlanRoadsPage = lazyWithRetry(() => import('./pages/seo/VMRDAMasterPlanRoadsPage').then(m => ({ default: m.VMRDAMasterPlanRoadsPage })))
const VMRDAMasterPlanLocalityPage = lazyWithRetry(() => import('./pages/seo/VMRDAMasterPlanLocalityPage').then(m => ({ default: m.VMRDAMasterPlanLocalityPage })))
const RERAAuthorityPage = lazyWithRetry(() => import('./pages/seo/RERAAuthorityPage').then(m => ({ default: m.RERAAuthorityPage })))
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })))
const SEODashboardPage = lazyWithRetry(() => import('./pages/admin/SEODashboardPage').then(m => ({ default: m.SEODashboardPage })))
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function AppContent() {
  const { showUsernamePrompt, setShowUsernamePrompt } = useAuth()

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>}>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/mobile-search" element={<MobileSearchPage />} />
              <Route path="/ai-assistant" element={<AIAssistantPage />} />
              <Route path="/vizag" element={<Navigate to="/localities" replace />} />
              <Route path="/vmrda-approved-plots-vizag" element={<VMRDAApprovedPlotsPage />} />
              <Route path="/residential-property-in-vizag" element={<ResidentialPropertyPage />} />
              <Route path="/flats-for-sale-in-vizag" element={<FlatsForSalePage />} />
              <Route path="/villas-in-vizag" element={<VillasPage />} />
              <Route path="/flats-for-rent-vizag" element={<FlatsForRentPage />} />
              <Route path="/pg-hostels-in-vizag" element={<PGHostelsPage />} />
              <Route path="/gated-community-plots-vizag" element={<GatedCommunityPlotsPage />} />
              <Route path="/madhurawada" element={<MadhurawadaPage />} />
              <Route path="/yendada" element={<YendadaPage />} />
              <Route path="/pm-palem" element={<PMPalemPage />} />
              <Route path="/mvp-colony" element={<MVPColonyPage />} />
              <Route path="/gajuwaka" element={<GajuwakaPage />} />
              <Route path="/properties" element={<PropertiesPage />} />
              <Route path="/property/:id" element={<PropertyDetailsPage />} />
              <Route path="/recommendations" element={<RecommendationsPage />} />
              
              {/* General Protected Routes */}
              <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
              <Route path="/favorites" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
              <Route path="/my-listings" element={<ProtectedRoute allowedRoles={['super_admin', 'property_admin', 'admin', 'owner', 'agent']}><MyListingsPage /></ProtectedRoute>} />
              <Route path="/add-property" element={<ProtectedRoute><AddPropertyPage /></ProtectedRoute>} />
              <Route path="/post-property" element={<ProtectedRoute><AddPropertyPage /></ProtectedRoute>} />
              <Route path="/edit-property/:id" element={<ProtectedRoute><EditPropertyPage /></ProtectedRoute>} />

              {/* Super Admin Routes */}
              <Route path="/admin" element={<ProtectedRoute allowedRoles={['super_admin', 'admin', 'property_admin']}><AdminDashboardPage /></ProtectedRoute>} />
              <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['super_admin', 'admin', 'property_admin']}><AdminDashboardPage /></ProtectedRoute>} />

              {/* Property Admin Routes */}
              <Route path="/property-admin" element={<ProtectedRoute allowedRoles={['super_admin', 'property_admin', 'admin']}><AdminPropertiesPage /></ProtectedRoute>} />
              <Route path="/admin/properties" element={<ProtectedRoute allowedRoles={['super_admin', 'property_admin', 'admin']}><AdminPropertiesPage /></ProtectedRoute>} />

              {/* Partner Admin Routes */}
              <Route path="/partner-admin" element={<ProtectedRoute allowedRoles={['super_admin', 'partner_admin', 'admin']}><AdminPartnersPage /></ProtectedRoute>} />
              <Route path="/admin/partners" element={<ProtectedRoute allowedRoles={['super_admin', 'partner_admin', 'admin']}><AdminPartnersPage /></ProtectedRoute>} />

              {/* Public Info Pages */}
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/contact" element={<ContactUsPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route path="/market-trends" element={<Navigate to="/property-prices-vizag" replace />} />
              <Route path="/nri-investments" element={<NRIInvestmentPage />} />
              <Route path="/legal-verification" element={<LegalVerificationPage />} />
              {/* Premium Home Loan Ecosystem */}
              <Route path="/home-loans" element={<HomeLoanHubPage />} />
              <Route path="/home-loans/compare" element={<CompareBanksPage />} />
              <Route path="/home-loans/banks/:bankId" element={<BankDetailsPage />} />
              <Route path="/home-loans/emi-calculator" element={<EMICalculatorPage />} />
              <Route path="/home-loans/eligibility" element={<EligibilityCalculatorPage />} />
              <Route path="/home-loans/affordability" element={<AffordabilityCalculatorPage />} />
              <Route path="/home-loans/stamp-duty" element={<StampDutyCalculatorPage />} />
              <Route path="/home-loans/documents" element={<DocumentChecklistPage />} />
              
              {/* New SEO Silo Routes */}
              <Route path="/plots/bhogapuram" element={<Navigate to="/localities/bhogapuram" replace />} />
              <Route path="/commercial/office-space" element={<Navigate to="/commercial-property-vizag" replace />} />
              <Route path="/insights/bhogapuram-airport-impact" element={<Navigate to="/localities/bhogapuram" replace />} />
              
              {/* PHASE 2 — Master SEO Website Architecture Routes */}
              <Route path="/property-in-vizag" element={<HubLandingPage />} />
              
              <Route path="/plots-for-sale-vizag" element={<HubLandingPage />} />
              <Route path="/houses-for-sale-vizag" element={<HubLandingPage />} />
              <Route path="/commercial-property-vizag" element={<HubLandingPage />} />
              
              <Route path="/property-prices-vizag" element={<PropertyPricesPage />} />
              
              <Route path="/vmrda-approved-layouts-vizag" element={<VMRDAAuthorityPage />} />
              <Route path="/vmrda/master-plan" element={<VMRDAMasterPlanPage />} />
              <Route path="/vmrda/master-plan/land-use" element={<VMRDAMasterPlanLandUsePage />} />
              <Route path="/vmrda/master-plan/roads" element={<VMRDAMasterPlanRoadsPage />} />
              <Route path="/vmrda/master-plan/:locality" element={<VMRDAMasterPlanLocalityPage />} />
              <Route path="/rera-approved-projects-vizag" element={<RERAAuthorityPage />} />
              
              <Route path="/localities" element={<LocalityDirectoryPage />} />
              <Route path="/localities/madhurawada" element={<Navigate to="/madhurawada" replace />} />
              <Route path="/localities/yendada" element={<Navigate to="/yendada" replace />} />
              <Route path="/localities/pm-palem" element={<Navigate to="/pm-palem" replace />} />
              <Route path="/localities/mvp-colony" element={<Navigate to="/mvp-colony" replace />} />
              <Route path="/localities/gajuwaka" element={<Navigate to="/gajuwaka" replace />} />
              <Route path="/localities/tagarapuvalasa" element={<Navigate to="/localities/thagarapuvalasa" replace />} />
              <Route path="/localities/bheemili" element={<Navigate to="/localities/bheemunipatnam" replace />} />
              <Route path="/localities/:localitySlug" element={<LocalityHubPage />} />
              
              <Route path="/projects" element={<NewProjectsPage />} />
              <Route path="/guides" element={<GuidesPage />} />
              
              {/* Partners */}
              <Route path="/partners" element={<PartnersPage />} />
              <Route path="/partner/apply" element={<PartnerApplyPage />} />
              <Route path="/partner/dashboard" element={<ProtectedRoute requirePartnerApproved><PartnerDashboardPage /></ProtectedRoute>} />
              <Route path="/partner/referrals/:id" element={<ProtectedRoute requirePartnerApproved><PartnerReferralDetailsPage /></ProtectedRoute>} />

              {/* Admin Internal SEO Health Dashboard */}
              <Route path="/admin/seo-dashboard" element={<SEODashboardPage />} />

              {/* 404 Catch-All Fallback */}
              {/* Old URLs that were in the sitemap: send them to the real pages */}
              <Route path="/about-us" element={<Navigate to="/about" replace />} />
              <Route path="/nri-investment-vizag" element={<Navigate to="/nri-investments" replace />} />
              <Route path="/home-loans/stamp-duty-calculator" element={<Navigate to="/home-loans/stamp-duty" replace />} />
              <Route path="/home-loans/document-checklist" element={<Navigate to="/home-loans/documents" replace />} />

              {/* Duplicate keyword URLs: one page per topic */}
              <Route path="/vmrda-plots" element={<Navigate to="/vmrda-approved-plots-vizag" replace />} />
              <Route path="/home-loan-emi-calculator" element={<Navigate to="/home-loans/emi-calculator" replace />} />
              <Route path="/residential/madhurawada" element={<Navigate to="/madhurawada" replace />} />
              <Route path="/vmrda/master-plan-2041" element={<Navigate to="/vmrda/master-plan" replace />} />
              <Route path="/home-loans/guide" element={<Navigate to="/home-loans" replace />} />
              <Route path="/property-for-sale-vizag" element={<Navigate to="/property-in-vizag" replace />} />
              <Route path="/real-estate-vizag" element={<Navigate to="/property-in-vizag" replace />} />
              <Route path="/villas-for-sale-vizag" element={<Navigate to="/villas-in-vizag" replace />} />
              <Route path="/property-for-rent-vizag" element={<Navigate to="/flats-for-rent-vizag" replace />} />
              <Route path="/plot-prices-vizag" element={<Navigate to="/property-prices-vizag" replace />} />
              <Route path="/flat-prices-vizag" element={<Navigate to="/property-prices-vizag" replace />} />
              <Route path="/vizag-real-estate-market" element={<Navigate to="/property-prices-vizag" replace />} />
              <Route path="/property-investment-vizag" element={<Navigate to="/property-prices-vizag" replace />} />
              <Route path="/rera-approved-flats" element={<Navigate to="/rera-approved-projects-vizag" replace />} />
              <Route path="/rera-projects-vizag" element={<Navigate to="/rera-approved-projects-vizag" replace />} />
              <Route path="/vizag/madhurawada" element={<Navigate to="/madhurawada" replace />} />
              <Route path="/vizag/yendada" element={<Navigate to="/yendada" replace />} />
              <Route path="/vizag/pm-palem" element={<Navigate to="/pm-palem" replace />} />
              <Route path="/vizag/mvp-colony" element={<Navigate to="/mvp-colony" replace />} />
              <Route path="/vizag/gajuwaka" element={<Navigate to="/gajuwaka" replace />} />
              <Route path="/flats-for-sale-vizag" element={<Navigate to="/flats-for-sale-in-vizag" replace />} />

              {/* 404: a real not-found page (noindex) instead of silently showing the homepage */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </ErrorBoundary>
        </Suspense>
        <Footer />
        <Suspense fallback={null}>
          <ChatBot />
        </Suspense>

        {showUsernamePrompt && (
          <UsernameModal onClose={() => setShowUsernamePrompt(false)} />
        )}
      </div>
    </Router>
  )
}

function App() {
  return (
    <AuthProvider>
      <SearchProvider>
        <AppContent />
      </SearchProvider>
    </AuthProvider>
  )
}

export default App
