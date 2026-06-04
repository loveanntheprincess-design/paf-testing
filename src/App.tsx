import './App.css'
import { AboutSection } from './components/AboutSection'
import { Hero } from './components/Hero'
import { LoanCalculator } from './components/LoanCalculator'
import { Reveal } from './components/Reveal'
import { SectionTitle } from './components/SectionTitle'
import { ServiceCard } from './components/ServiceCard'
import { Testimonial } from './components/Testimonial'

const services = [
  {
    badge: '01',
    title: 'Personal and Business Loans',
    description:
      'Affordable capital for individuals, entrepreneurs, and small businesses, with micro-financing support designed to widen access and fuel practical growth.',
    details:
      'The offering is built around accessible and personalized funding that helps clients respond to immediate needs while pursuing longer-term aspirations.',
    highlights: ['Micro-financing', 'Working capital', 'Inclusive access'],
  },
  {
    badge: '02',
    title: 'Mortgage Brokerage Services',
    description:
      'Guidance for first-time buyers and refinancing clients, with transparent lender comparisons and mortgage support that makes homeownership easier to navigate.',
    details:
      'The process focuses on accessibility, transparency, and practical lender matching so clients can move toward homeownership with more confidence.',
    highlights: ['First-time buyers', 'Refinancing', 'Lender access'],
  },
  {
    badge: '03',
    title: 'Fintech Solutions',
    description:
      'Digital financial tools that support peer-to-peer transactions, secure payment gateways, lending workflows, insurtech needs, and stronger financial visibility.',
    details:
      'The service scope also covers budgeting, financial planning, and other tools that help underserved individuals and businesses manage cash flow more effectively.',
    highlights: ['P2P payments', 'Payment gateways', 'Insurtech support'],
  },
  {
    badge: '04',
    title: 'Debt Factoring Services',
    description:
      'Debt factoring and purchase order financing that help entrepreneurs unlock cash flow, manage obligations more strategically, and keep operations moving.',
    details:
      'It is designed for small and emerging businesses that need affordable capital and stronger working-capital support to stay responsive and deliver consistently.',
    highlights: ['Debt factoring', 'PO financing', 'Cash-flow support'],
  },
  {
    badge: '05',
    title: 'Credit Repair and Rating Services',
    description:
      'Credit repair and credit-building support that helps clients strengthen their history, improve readiness for future borrowing, and qualify for larger financial opportunities.',
    details:
      'Beyond short-term finance, the goal is to help individuals and small business owners build a stronger foundation for more extensive financial access over time.',
    highlights: ['Credit repair', 'Credit building', 'Borrowing readiness'],
  },
  {
    badge: '06',
    title: 'Escrow Services',
    description:
      'Escrow services for rentals, real estate, farming acquisitions, and other major purchases, with neutral third-party protection until all agreed terms are met.',
    details:
      'This structure provides peace of mind for both buyers and sellers by helping ensure that transaction conditions are satisfied before funds are released.',
    highlights: ['House rentals', 'Property purchases', 'Third-party protection'],
  },
]

const commitments = [
  {
    title: 'Reliability',
    description:
      'Consistent service, dependable communication, and financial support clients can plan around.',
  },
  {
    title: 'Empathy',
    description:
      'Solutions shaped by real financial pressures, with a human approach to each client situation.',
  },
  {
    title: 'Growth and Inclusion',
    description:
      'Wider access to financial tools for underserved communities, entrepreneurs, and emerging businesses.',
  },
]

function HomePage() {
  return (
    <main className="page-shell">
      <Hero />

      <section className="section section--plain" id="loans">
        <div className="container feature feature--stacked">
          <Reveal className="feature__content" direction="left">
            <article className="feature-panel">
              <SectionTitle
                eyebrow="Personal lending"
                title="Need a Quick Loan"
                description="Tailored financial support for students, working professionals, and individuals who need timely access to funding."
              />
              <p className="feature__text">
                Small, accessible loans help clients manage urgent expenses,
                short-term pressure, and near-term opportunities with greater
                confidence.
              </p>
              <a className="button button--primary" href="#calculator">
                Apply Now
              </a>
            </article>
          </Reveal>
          <Reveal className="feature__support" delay={140} direction="right">
            <article className="feature-note">
              <p className="feature-note__eyebrow">Who it serves</p>
              <h3>Support shaped around real borrowing needs</h3>
              <ul className="feature-list">
                <li>Students navigating urgent tuition and study costs</li>
                <li>Working professionals handling short-term financial pressure</li>
                <li>Individuals seeking simple, accessible borrowing options</li>
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section section--plain" id="business">
        <div className="container feature feature--stacked">
          <Reveal className="feature__content" direction="left">
            <article className="feature-panel feature-panel--accent">
              <SectionTitle
                eyebrow="Business finance"
                title="Fuel Your Business Ambitions with Press Archer Franklin"
                description="Funding solutions that help small businesses and entrepreneurs stay responsive, deliver confidently, and grow with structure."
              />
              <p className="feature__text">
                Business loans, purchase order financing, and debt factoring are
                positioned to solve cash-flow gaps without losing sight of longer-term
                growth.
              </p>
              <a className="button button--primary" href="#services">
                Apply Now
              </a>
            </article>
          </Reveal>
          <Reveal className="feature__support" delay={140} direction="right">
            <article className="feature-note feature-note--dark">
              <p className="feature-note__eyebrow">Business focus</p>
              <h3>Funding tools that help businesses keep moving</h3>
              <ul className="feature-list feature-list--light">
                <li>Business loans for emerging and growing companies</li>
                <li>Purchase order financing to support delivery commitments</li>
                <li>Debt factoring for healthier working-capital flow</li>
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section section--services" id="services">
        <div className="container">
          <Reveal direction="up">
            <SectionTitle
              eyebrow="Our Services"
              title="Let Us Help You"
              description="Press Archer Franklin supports students, professionals, homeowners, entrepreneurs, and growing businesses with lending, mortgage guidance, fintech tools, debt factoring, credit-building, and secure escrow services."
              align="center"
            />
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal
                key={service.title}
                delay={index * 80}
                direction="up"
              >
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--accent" id="calculator">
        <div className="container calculator-layout">
          <Reveal className="calculator-aside" direction="left">
            <SectionTitle
              eyebrow="Loan calculator"
              title="Estimate repayments before you apply"
              description="Review estimated repayments, total interest, and total cost before moving forward with an application."
              light
            />
          </Reveal>
          <Reveal delay={120} direction="right">
            <LoanCalculator />
          </Reveal>
        </div>
      </section>

      <AboutSection commitments={commitments} />

      <Testimonial
        quote="Press Archer Franklin played an important role in helping me turn my catering business into something real. Their financial assistance gave me the capital I needed, and their team showed a genuine commitment to small businesses every step of the way."
        name="Shaidah Phillemon"
        company="Shai Cooks"
      />
    </main>
  )
}

export default HomePage
