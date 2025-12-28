import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    Home,
    Wrench,
    FileText,
    TrendingUp,
    Menu,
    X,
    Zap
} from 'lucide-react'

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { path: '/', label: 'Home', icon: Home },
        { path: '/tools', label: 'Tools', icon: Wrench },
        { path: '/analysis', label: 'Analysis', icon: FileText },
        { path: '/dcf-model', label: 'DCF Model', icon: TrendingUp },
    ]

    return (
        <motion.nav
            className={`navbar ${isScrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <div className="navbar-logo-icon">
                        <Zap size={20} />
                    </div>
                    <span className="navbar-logo-text">FinanceIQ</span>
                </Link>

                <ul className={`navbar-nav ${isMobileMenuOpen ? 'active' : ''}`}>
                    {navLinks.map((link) => {
                        const Icon = link.icon
                        return (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <Icon size={18} />
                                    {link.label}
                                </Link>
                            </li>
                        )
                    })}
                    <li>
                        <Link to="/analysis" className="navbar-cta">
                            <Zap size={16} />
                            Get Started
                        </Link>
                    </li>
                </ul>

                <button
                    className="navbar-mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </motion.nav>
    )
}

export default Navbar
