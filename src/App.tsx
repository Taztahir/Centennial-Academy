import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Navbar from './components/ui/navbar'
import Hero24 from './components/ui/hero-24'
import Announcement from './components/ui/announcement'
import Footer15 from './components/ui/footer-15'
import Login from './components/ui/login'
import Features4 from './components/ui/features'
import Testimonials1 from './components/ui/testimonials'
import { Faq1 } from './components/ui/accordion'
import ErrorOne from './components/ui/error'
import ScrollToTop from './components/ui/scroll-to-top'
import ScrollToTopButton from './components/ui/scroll-to-top-button'

const schoolFaqs = [
  {
    id: 'faq-1',
    question: 'How do we apply for admission to Centennial Academy?',
    answer: 'The admissions process starts by registering a parent account in our portal. After filling out the student profile, you will schedule a campus tour, followed by an academic evaluation and parent interview.',
    date: 'Updated July 2026',
  },
  {
    id: 'faq-2',
    question: 'What curriculum does Centennial follow?',
    answer: 'Centennial follows a comprehensive, inquiry-based STEAM (Science, Technology, Engineering, Arts, and Mathematics) curriculum. We offer honors courses, advanced electives, and standard college-preparatory pathways to match all learning styles.',
    date: 'Updated May 2026',
  },
  {
    id: 'faq-3',
    question: 'Is student bus transportation available?',
    answer: 'Yes, we provide safe, school-managed bus services covering most neighborhoods in the metro area. All buses are equipped with live GPS tracking accessible via the parent portal and have trained school bus monitors.',
    date: 'Updated June 2026',
  },
  {
    id: 'faq-4',
    question: 'How can parents monitor academic performance?',
    answer: 'Parents can log into our secure portal to view real-time class attendance, test results, project grades, and teacher feedback. We also hold quarterly conferences and send out weekly newsletters.',
    date: 'Updated July 2026',
  },
]

// ─── Page Components ────────────────────────────────────────────────────────

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-[#fcfbf8] min-h-screen text-neutral-800 selection:bg-green-500/10 selection:text-[#064e3b]">
      <Navbar
        brandName="Centennial Academy"
        onLoginClick={() => navigate('/login')}
        onCtaClick={() => navigate('/signup')}
      />

      <div id="home">
        <Hero24 onPrimaryCtaClick={() => navigate('/signup')} />
      </div>

      <div id="features">
        <Features4 />
      </div>

      <div id="testimonials">
        <Testimonials1 />
      </div>

      <div id="faq" className="bg-[#fcfbf8] border-t border-[#eef0eb]">
        <Faq1
          badge="Admissions & Academics"
          title={
            <>
              Frequently Asked <span className="italic text-[#064e3b]">Questions</span>
            </>
          }
          faqs={schoolFaqs}
        />
      </div>

      <Footer15
        brandName="Centennial Academy"
        heroBrandName="CENTENNIAL"
        description="Empowering the next generation of scholars, researchers, and global citizens through academic rigor and character education."
        ctaLabel="Apply for Admission"
        ctaHref="/signup"
      />

      <Announcement />
      <ScrollToTopButton />
    </div>
  )
}

function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const navigate = useNavigate()

  return (
    <Login
      initialMode={mode}
      onBackToHome={() => navigate('/')}
      onToggleMode={(m) => navigate(m === 'login' ? '/login' : '/signup')}
    />
  )
}

function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <ErrorOne
      code="404"
      title="Page Not Found"
      description="The page you are looking for doesn't exist or has been moved."
      action={{
        label: 'Go Back Home',
        onClick: () => navigate('/'),
      }}
    />
  )
}

// ─── Root App ────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      {/* Scrolls window to top on every route change */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route path="/404" element={<NotFoundPage />} />
        {/* Catch-all → 404 */}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </>
  )
}