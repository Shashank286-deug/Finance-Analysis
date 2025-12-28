import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    ArrowRight,
    BarChart3,
    FileSearch,
    Bot,
    TrendingUp,
    Shield,
    Zap,
    Clock,
    CheckCircle2,
    Users,
    Building2,
    Award
} from 'lucide-react'

function Home() {
    const features = [
        {
            icon: FileSearch,
            title: 'Smart Document Analysis',
            description: 'Upload your financial statements and get instant AI-powered insights. Supports PDF, Excel, and CSV formats.'
        },
        {
            icon: Bot,
            title: 'Intelligent Q&A',
            description: 'Ask any question about your financial data and receive accurate, contextual answers in seconds.'
        },
        {
            icon: TrendingUp,
            title: 'DCF Modeling',
            description: 'Generate professional-grade Discounted Cash Flow models with real-time calculations.'
        },
        {
            icon: BarChart3,
            title: 'Visual Analytics',
            description: 'Beautiful charts and visualizations that make complex financial data easy to understand.'
        },
        {
            icon: Shield,
            title: 'Bank-Grade Security',
            description: 'Your data is encrypted and secure. We never share your information with third parties.'
        },
        {
            icon: Zap,
            title: 'Lightning Fast',
            description: 'Get results in seconds, not hours. Our AI processes documents 100x faster than traditional methods.'
        }
    ]

    const stats = [
        { value: '10K+', label: 'Documents Analyzed' },
        { value: '99.9%', label: 'Accuracy Rate' },
        { value: '50+', label: 'Financial Metrics' }
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    <div className="hero-gradient"></div>
                    <div className="hero-grid"></div>
                    <div className="hero-particles">
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="hero-particle"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 5}s`,
                                    animationDuration: `${5 + Math.random() * 5}s`
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div className="hero-container">
                    <div className="hero-content">
                        <motion.div
                            className="hero-badge"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="hero-badge-dot"></span>
                            AI-Powered Financial Intelligence
                        </motion.div>

                        <motion.h1
                            className="hero-title"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            Transform Your{' '}
                            <span className="hero-title-gradient">Financial Data</span>{' '}
                            Into Actionable Insights
                        </motion.h1>

                        <motion.p
                            className="hero-description"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            Upload your financial statements and let our AI analyze them instantly.
                            Ask questions, generate DCF models, and make smarter investment decisions
                            with confidence.
                        </motion.p>

                        <motion.div
                            className="hero-actions"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <Link to="/analysis" className="btn btn-primary btn-lg">
                                Start Analyzing
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/tools" className="btn btn-secondary btn-lg">
                                Explore Tools
                            </Link>
                        </motion.div>

                        <motion.div
                            className="hero-stats"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            {stats.map((stat, index) => (
                                <div key={index} className="hero-stat">
                                    <div className="hero-stat-value">{stat.value}</div>
                                    <div className="hero-stat-label">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="hero-visual-main">
                            <div className="hero-visual-glow"></div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                marginBottom: '1rem'
                            }}>
                                <BarChart3 size={24} style={{ color: 'var(--color-primary)' }} />
                                <span style={{ fontWeight: 600 }}>Financial Dashboard</span>
                            </div>
                            <div className="hero-chart">
                                <div className="hero-chart-bars">
                                    {[65, 45, 80, 55, 90, 70, 85].map((height, i) => (
                                        <div
                                            key={i}
                                            className="hero-chart-bar"
                                            style={{
                                                height: `${height}%`,
                                                animationDelay: `${i * 0.1}s`
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginTop: '1rem',
                                fontSize: '0.875rem',
                                color: 'var(--text-secondary)'
                            }}>
                                <span>Revenue Growth</span>
                                <span style={{ color: 'var(--color-accent-green)', fontWeight: 600 }}>+24.5%</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="section-container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="section-label">
                            <Zap size={14} />
                            Features
                        </span>
                        <h2 className="section-title">
                            Everything You Need for{' '}
                            <span className="text-gradient">Financial Analysis</span>
                        </h2>
                        <p className="section-description">
                            Our platform combines cutting-edge AI with professional financial tools
                            to give you insights that used to require expensive consultants.
                        </p>
                    </motion.div>

                    <motion.div
                        className="features-grid"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {features.map((feature, index) => {
                            const Icon = feature.icon
                            return (
                                <motion.div
                                    key={index}
                                    className="feature-card"
                                    variants={itemVariants}
                                    whileHover={{ y: -8 }}
                                >
                                    <div className="feature-card-icon">
                                        <Icon size={28} />
                                    </div>
                                    <h3 className="feature-card-title">{feature.title}</h3>
                                    <p className="feature-card-description">{feature.description}</p>
                                </motion.div>
                            )
                        })}
                    </motion.div>
                </div>
            </section>

            {/* USP Section */}
            <section className="section">
                <div className="section-container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="section-label">
                            <Award size={14} />
                            Why Choose Us
                        </span>
                        <h2 className="section-title">
                            The <span className="text-gradient">Smarter Way</span> to Analyze Finances
                        </h2>
                    </motion.div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                        marginTop: '2rem'
                    }}>
                        <motion.div
                            className="feature-card"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="feature-card-icon">
                                <Clock size={28} />
                            </div>
                            <h3 className="feature-card-title">Save Hours of Work</h3>
                            <p className="feature-card-description">
                                What takes analysts hours, our AI does in seconds. Focus on making decisions, not crunching numbers.
                            </p>
                            <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
                                {['Instant document parsing', 'Automated ratio calculations', 'Real-time insights'].map((item, i) => (
                                    <li key={i} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.5rem 0',
                                        color: 'var(--text-secondary)',
                                        fontSize: '0.875rem'
                                    }}>
                                        <CheckCircle2 size={16} style={{ color: 'var(--color-accent-green)' }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            className="feature-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="feature-card-icon">
                                <Users size={28} />
                            </div>
                            <h3 className="feature-card-title">Built for Everyone</h3>
                            <p className="feature-card-description">
                                Whether you're an individual investor or a financial professional, our tools adapt to your needs.
                            </p>
                            <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
                                {['No finance degree required', 'Plain English explanations', 'Customizable reports'].map((item, i) => (
                                    <li key={i} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.5rem 0',
                                        color: 'var(--text-secondary)',
                                        fontSize: '0.875rem'
                                    }}>
                                        <CheckCircle2 size={16} style={{ color: 'var(--color-accent-green)' }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            className="feature-card"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="feature-card-icon">
                                <Building2 size={28} />
                            </div>
                            <h3 className="feature-card-title">Enterprise Ready</h3>
                            <p className="feature-card-description">
                                Scale from personal use to enterprise deployment with confidence and security.
                            </p>
                            <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
                                {['SOC 2 compliant', 'Team collaboration', 'API access'].map((item, i) => (
                                    <li key={i} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.5rem 0',
                                        color: 'var(--text-secondary)',
                                        fontSize: '0.875rem'
                                    }}>
                                        <CheckCircle2 size={16} style={{ color: 'var(--color-accent-green)' }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="section-container">
                    <motion.div
                        style={{
                            textAlign: 'center',
                            padding: '4rem 2rem',
                            background: 'var(--gradient-surface)',
                            borderRadius: 'var(--radius-xl)',
                            border: '1px solid var(--border-color)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '-50%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '100%',
                            height: '200%',
                            background: 'var(--gradient-glow)',
                            opacity: 0.5,
                            pointerEvents: 'none'
                        }} />
                        <h2 style={{
                            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                            fontWeight: 700,
                            marginBottom: '1rem',
                            position: 'relative'
                        }}>
                            Ready to Transform Your <span className="text-gradient">Financial Analysis</span>?
                        </h2>
                        <p style={{
                            color: 'var(--text-secondary)',
                            fontSize: '1.125rem',
                            maxWidth: '600px',
                            margin: '0 auto 2rem',
                            position: 'relative'
                        }}>
                            Join thousands of investors and analysts who are making smarter decisions
                            with FinanceIQ.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', position: 'relative' }}>
                            <Link to="/analysis" className="btn btn-primary btn-lg">
                                Get Started Free
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/tools" className="btn btn-secondary btn-lg">
                                View All Tools
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default Home
