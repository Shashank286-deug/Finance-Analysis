import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Tools from './pages/Tools'
import Analysis from './pages/Analysis'
import DCFModel from './pages/DCFModel'
import PortfolioAnalyzer from './pages/PortfolioAnalyzer'
import RatioCalculator from './pages/RatioCalculator'
import CompoundInterest from './pages/CompoundInterest'
import FinancialTemplates from './pages/FinancialTemplates'

function App() {
    return (
        <div className="app">
            <Navbar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/tools" element={<Tools />} />
                    <Route path="/analysis" element={<Analysis />} />
                    <Route path="/dcf-model" element={<DCFModel />} />
                    <Route path="/portfolio" element={<PortfolioAnalyzer />} />
                    <Route path="/ratio-calculator" element={<RatioCalculator />} />
                    <Route path="/compound-interest" element={<CompoundInterest />} />
                    <Route path="/templates" element={<FinancialTemplates />} />
                </Routes>
            </main>
            <Footer />
        </div>
    )
}

export default App
