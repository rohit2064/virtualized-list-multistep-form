import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import VirtualizedList from './components/VirtualizedList'
import Step1 from './form/Step1'
import Step2 from './form/Step2'
import Step3 from './form/Step3'
import Review from './form/Review'
import { FormProvider } from './form/FormContext'


export default function App() {
return (
<FormProvider>
<div className="app">
<nav className="topnav">
<Link to="/">Home</Link>
<Link to="/list">Virtualized List</Link>
<Link to="/form/step/1">Multi-Step Form</Link>
</nav>


<main className="main">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/list" element={<VirtualizedList />} />


<Route path="/form/step/1" element={<Step1 />} />
<Route path="/form/step/2" element={<Step2 />} />
<Route path="/form/step/3" element={<Step3 />} />
<Route path="/form/review" element={<Review />} />


<Route path="*" element={<NotFound />} />
</Routes>
</main>
</div>
</FormProvider>
)
}


function Home() {
return (
<div>
<h1>Virtualized List + Multi-Step Form</h1>
<p>This demo includes a custom virtualized list (10,000+ items) and a 3-step form that persists to localStorage.</p>
</div>
)
}


function NotFound() {
return <h2>404 — Not Found</h2>
}