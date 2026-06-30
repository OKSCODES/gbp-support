import { useMemo, useState } from 'react'
import './App.css'

const reviewServices = [
  'Missing reviews',
  'Remove reviews',
  'Reviews rating',
  'Reviews score',
  'Reviews counts',
  'Merge reviews',
  'Transfer reviews',
  'Disable review button',
]

const suspensionServices = [
  'How to appeal',
  'Check any violations',
  'Correct business information',
  'Account type',
  'Re-appeal',
  'Understand the WHY',
  'Appeal did not go through',
  'No way to appeal',
]

const ownershipServices = [
  'How to request ownership',
  'What happens after the request',
  'How to claim',
  'How to verify',
  'What to do if the request is denied',
  'Request expired',
  'Request did not go through',
]

const cases = [
  {
    id: 'GBP-1048',
    client: 'Lapynshai Enterprises',
    issue: 'Suspended profile appeal',
    category: 'Suspended / Disabled',
    status: 'Needs Review',
    priority: 'High',
    submitted: 'Today, 10:35 AM',
  },
  {
    id: 'GBP-1047',
    client: 'Shillong Mobile Repair',
    issue: 'Missing 18 reviews',
    category: 'Reviews',
    status: 'In Progress',
    priority: 'Medium',
    submitted: 'Yesterday, 4:20 PM',
  },
  {
    id: 'GBP-1046',
    client: 'Sohra Homestay',
    issue: 'Ownership request denied',
    category: 'Ownership',
    status: 'Waiting Client',
    priority: 'Low',
    submitted: '28 Jun, 2:15 PM',
  },
]

const clientCases = [
  {
    id: 'GBP-2041',
    business: 'My Business Profile',
    issue: 'Review count not updating',
    status: 'Submitted',
    nextStep: 'Our team will check the screenshots and profile link.',
  },
  {
    id: 'GBP-2039',
    business: 'My Second Location',
    issue: 'Verification failed',
    status: 'Waiting for documents',
    nextStep: 'Upload a clear business document and storefront photo.',
  },
]

function Badge({ children, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue-50 text-blue-700 ring-blue-100',
    green: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    yellow: 'bg-amber-50 text-amber-700 ring-amber-100',
    red: 'bg-red-50 text-red-700 ring-red-100',
    slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  }

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>
      {children}
    </span>
  )
}

function Navbar({ currentView, setCurrentView }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button onClick={() => setCurrentView('home')} className="flex items-center gap-3 text-left">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-700 text-lg font-black text-white shadow-lg shadow-blue-700/20">G</span>
          <span>
            <span className="block text-lg font-black tracking-tight text-slate-950">GBP Support</span>
            <span className="block text-xs font-semibold text-slate-500">Google Maps business help</span>
          </span>
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {['home', 'client', 'admin'].map((item) => (
            <button
              key={item}
              onClick={() => setCurrentView(item)}
              className={`rounded-full px-4 py-2 text-sm font-bold capitalize transition ${
                currentView === item ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              {item === 'home' ? 'Website' : `${item} Portal`}
            </button>
          ))}
        </div>

        <button onClick={() => setCurrentView('client')} className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 hover:bg-blue-800">
          Submit Case
        </button>
      </nav>
    </header>
  )
}

function ServiceGroup({ title, description, items, accent }) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className={`mb-5 h-12 w-12 rounded-2xl ${accent}`}></div>
      <h3 className="text-xl font-black text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} tone="slate">{item}</Badge>
        ))}
      </div>
    </article>
  )
}

function Home({ setCurrentView }) {
  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <div className="absolute left-1/2 top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl"></div>
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <div className="relative z-10">
            <Badge tone="blue">Frontend only now • Firebase later</Badge>
            <h1 className="mt-6 max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Professional support portal for Google Business Profile issues.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Help business owners submit review, suspension, ownership, and verification cases through a clean client portal while admins manage every request from a separate dashboard.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => setCurrentView('client')} className="rounded-2xl bg-blue-700 px-6 py-4 text-sm font-black text-white shadow-xl shadow-blue-700/20 hover:bg-blue-800">
                Open Client Portal
              </button>
              <button onClick={() => setCurrentView('admin')} className="rounded-2xl border border-slate-300 bg-white px-6 py-4 text-sm font-black text-slate-900 hover:border-slate-950">
                Open Admin Portal
              </button>
            </div>
            <p className="mt-5 text-xs font-semibold text-slate-500">
              Note: The app should guide customers clearly, not guarantee Google approval, review restoration, or reinstatement.
            </p>
          </div>

          <div className="relative z-10 rounded-[2.5rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200/80">
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-blue-200">Live case snapshot</p>
                  <h2 className="text-2xl font-black">Separate portals</h2>
                </div>
                <Badge tone="green">Ready UI</Badge>
              </div>
              <div className="mt-6 grid gap-3">
                {cases.map((item) => (
                  <div key={item.id} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-black">{item.id}</p>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-950">{item.status}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-200">{item.client}</p>
                    <p className="text-sm text-slate-400">{item.issue}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge tone="green">Services</Badge>
          <h2 className="mt-4 text-3xl font-black text-slate-950 sm:text-4xl">Organized exactly around your business services.</h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <ServiceGroup title="Review Support" description="For customers facing missing reviews, rating changes, review count issues, transfer/merge concerns, and review button problems." items={reviewServices} accent="bg-blue-600" />
          <ServiceGroup title="Suspended / Disabled" description="For businesses that need help understanding violations, preparing appeals, correcting profile details, and planning re-appeals." items={suspensionServices} accent="bg-red-500" />
          <ServiceGroup title="Ownership & Verification" description="For claiming, verifying, ownership requests, denied requests, expired requests, and failed request situations." items={ownershipServices} accent="bg-emerald-500" />
        </div>
      </section>
    </main>
  )
}

function ClientPortal() {
  const [form, setForm] = useState({ issueType: 'Reviews' })
  const services = useMemo(() => {
    if (form.issueType === 'Reviews') return reviewServices
    if (form.issueType === 'Suspended / Disabled') return suspensionServices
    return ownershipServices
  }, [form.issueType])

  return (
    <main className="bg-slate-50">
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <aside className="rounded-[2rem] bg-blue-700 p-8 text-white shadow-xl shadow-blue-700/20">
          <Badge tone="blue">Client Portal</Badge>
          <h1 className="mt-5 text-3xl font-black">Submit and track your business profile case.</h1>
          <p className="mt-4 leading-7 text-blue-100">Clients get a simple form, case tracking, document checklist, and status view. Firebase authentication and database can be connected later without changing the frontend layout.</p>
          <div className="mt-8 grid gap-4">
            {clientCases.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                <div className="flex items-center justify-between">
                  <p className="font-black">{item.id}</p>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-blue-700">{item.status}</span>
                </div>
                <p className="mt-2 font-semibold">{item.issue}</p>
                <p className="mt-1 text-sm text-blue-100">{item.nextStep}</p>
              </div>
            ))}
          </div>
        </aside>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-black text-slate-950">New case intake form</h2>
          <p className="mt-2 text-sm text-slate-600">Frontend-only form. Later this will save to Firestore and upload screenshots to Firebase Storage.</p>

          <form className="mt-8 grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700">Business Name<input className="input" placeholder="Example: ABC Store" /></label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">Phone Number<input className="input" placeholder="+91 98765 43210" /></label>
            </div>
            <label className="grid gap-2 text-sm font-bold text-slate-700">Google Maps / Business Profile Link<input className="input" placeholder="Paste your Google Maps business link" /></label>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700">Issue Category<select className="input" value={form.issueType} onChange={(e) => setForm({ ...form, issueType: e.target.value })}><option>Reviews</option><option>Suspended / Disabled</option><option>Ownership</option></select></label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">Specific Service<select className="input">{services.map((service) => <option key={service}>{service}</option>)}</select></label>
            </div>
            <label className="grid gap-2 text-sm font-bold text-slate-700">Explain the problem<textarea className="input min-h-32" placeholder="Tell us what happened, dates, messages from Google, and what you already tried." /></label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">Upload Screenshot / Document<div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">Upload UI placeholder — Firebase Storage later</div></label>
            <button type="button" className="rounded-2xl bg-blue-700 px-6 py-4 text-sm font-black text-white hover:bg-blue-800">Submit Case Preview</button>
          </form>
        </section>
      </section>
    </main>
  )
}

function AdminPortal() {
  const stats = [
    ['Total Cases', '248'],
    ['Open Cases', '37'],
    ['High Priority', '9'],
    ['Resolved', '186'],
  ]

  return (
    <main className="bg-slate-950 text-white">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Badge tone="slate">Admin Portal</Badge>
            <h1 className="mt-5 text-3xl font-black sm:text-4xl">Manage client cases, priorities, and follow-ups.</h1>
            <p className="mt-3 max-w-2xl text-slate-400">This dashboard is separate from the client area. Later, Firebase Auth roles can protect this page for admins only.</p>
          </div>
          <button className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-950">Export Cases</button>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-[1.5rem] bg-white/10 p-5 ring-1 ring-white/10">
              <p className="text-sm font-semibold text-slate-400">{label}</p>
              <p className="mt-2 text-3xl font-black">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-[2rem] bg-white text-slate-950 shadow-2xl shadow-black/20">
          <div className="border-b border-slate-200 p-6">
            <h2 className="text-2xl font-black">Case queue</h2>
            <p className="mt-1 text-sm text-slate-600">Frontend table with sample data. Later it will read from Firestore.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr><th className="px-6 py-4">Case ID</th><th className="px-6 py-4">Client</th><th className="px-6 py-4">Category</th><th className="px-6 py-4">Issue</th><th className="px-6 py-4">Priority</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Submitted</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cases.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-6 py-5 font-black text-blue-700">{item.id}</td>
                    <td className="px-6 py-5 font-bold">{item.client}</td>
                    <td className="px-6 py-5">{item.category}</td>
                    <td className="px-6 py-5">{item.issue}</td>
                    <td className="px-6 py-5"><Badge tone={item.priority === 'High' ? 'red' : item.priority === 'Medium' ? 'yellow' : 'green'}>{item.priority}</Badge></td>
                    <td className="px-6 py-5"><Badge tone="blue">{item.status}</Badge></td>
                    <td className="px-6 py-5 text-slate-500">{item.submitted}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}

function App() {
  const [currentView, setCurrentView] = useState('home')

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      {currentView === 'home' && <Home setCurrentView={setCurrentView} />}
      {currentView === 'client' && <ClientPortal />}
      {currentView === 'admin' && <AdminPortal />}
      <footer className="border-t border-slate-200 bg-white px-4 py-8 text-center text-sm font-semibold text-slate-500">
        GBP Support frontend prototype — React + Tailwind CSS. Firebase integration will be added later.
      </footer>
    </div>
  )
}

export default App
