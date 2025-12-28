import { Link } from 'react-router-dom'
import { Zap, Twitter, Linkedin, Github, Mail } from 'lucide-react'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <div className="footer-logo-icon">
                                <Zap size={18} />
                            </div>
                            FinanceIQ
                        </Link>
                        <p className="footer-description">
                            AI-powered financial analysis platform. Get instant insights from your
                            financial statements with intelligent Q&A and professional DCF models.
                        </p>
                        <div className="footer-social">
                            <a href="#" className="footer-social-link" aria-label="Twitter">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="footer-social-link" aria-label="LinkedIn">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="footer-social-link" aria-label="GitHub">
                                <Github size={18} />
                            </a>
                            <a href="#" className="footer-social-link" aria-label="Email">
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4>Product</h4>
                        <ul className="footer-links">
                            <li><Link to="/tools" className="footer-link">Tools</Link></li>
                            <li><Link to="/analysis" className="footer-link">Analysis</Link></li>
                            <li><Link to="/dcf-model" className="footer-link">DCF Model</Link></li>
                            <li><a href="#" className="footer-link">Pricing</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Resources</h4>
                        <ul className="footer-links">
                            <li><a href="#" className="footer-link">Documentation</a></li>
                            <li><a href="#" className="footer-link">API Reference</a></li>
                            <li><a href="#" className="footer-link">Blog</a></li>
                            <li><a href="#" className="footer-link">Case Studies</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Company</h4>
                        <ul className="footer-links">
                            <li><a href="#" className="footer-link">About Us</a></li>
                            <li><a href="#" className="footer-link">Careers</a></li>
                            <li><a href="#" className="footer-link">Contact</a></li>
                            <li><a href="#" className="footer-link">Partners</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} FinanceIQ. All rights reserved.
                    </p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
