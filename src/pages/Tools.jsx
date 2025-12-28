import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    FileSearch,
    TrendingUp,
    PieChart,
    BarChart3,
    Calculator,
    FileSpreadsheet,
    LineChart,
    Wallet,
    CheckCircle2,
    ArrowRight
} from 'lucide-react'

function Tools() {
    const tools = [
        {
            icon: FileSearch,
            title: 'Financial Statement Analyzer',
            category: 'Analysis',
            description: 'Upload income statements, balance sheets, and cash flow statements for comprehensive AI-powered analysis.',
            features: [
                'Automatic document parsing',
                'Key metrics extraction',
                'Trend identification',
                'Comparative analysis'
            ],
            link: '/analysis',
            color: '#6366f1'
        },
        {
            icon: TrendingUp,
            title: 'DCF Valuation Model',
            category: 'Modeling',
            description: 'Generate professional Discounted Cash Flow models with customizable assumptions and real-time calculations.',
            features: [
                'Multi-stage DCF modeling',
                'Sensitivity analysis',
                'Terminal value calculation',
                'Export to Excel'
            ],
            link: '/dcf-model',
            color: '#8b5cf6'
        },
        {
            icon: PieChart,
            title: 'Portfolio Analyzer',
            category: 'Analysis',
            description: 'Analyze your investment portfolio for risk, diversification, and performance metrics.',
            features: [
                'Risk assessment',
                'Sector allocation',
                'Performance tracking',
                'Rebalancing suggestions'
            ],
            link: '/portfolio',
            color: '#22d3ee'
        },
        {
            icon: BarChart3,
            title: 'Ratio Calculator',
            category: 'Tools',
            description: 'Calculate all essential financial ratios including profitability, liquidity, and solvency metrics.',
            features: [
                'Profitability ratios',
                'Liquidity ratios',
                'Leverage ratios',
                'Industry benchmarks'
            ],
            link: '/ratio-calculator',
            color: '#10b981'
        },
        {
            icon: Calculator,
            title: 'Compound Interest Calculator',
            category: 'Tools',
            description: 'Project future values with our powerful compound interest calculator with various compounding frequencies.',
            features: [
                'Multiple compounding periods',
                'Contribution modeling',
                'Inflation adjustment',
                'Visual projections'
            ],
            link: '/compound-interest',
            color: '#f59e0b'
        },
        {
            icon: FileSpreadsheet,
            title: 'Financial Model Templates',
            category: 'Templates',
            description: 'Access pre-built financial model templates for various industries and use cases.',
            features: [
                'Industry templates',
                'Startup valuations',
                'M&A models',
                'LBO analysis'
            ],
            link: '/templates',
            color: '#ec4899'
        }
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
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <div className="tools-page">
            <section className="section">
                <div className="section-container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="section-label">
                            <Calculator size={14} />
                            Financial Tools
                        </span>
                        <h1 className="section-title">
                            Powerful Tools for{' '}
                            <span className="text-gradient">Smart Analysis</span>
                        </h1>
                        <p className="section-description">
                            Access our suite of professional-grade financial analysis tools.
                            From document analysis to valuation models, we've got you covered.
                        </p>
                    </motion.div>

                    <motion.div
                        className="tools-grid"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {tools.map((tool, index) => {
                            const Icon = tool.icon
                            return (
                                <motion.div
                                    key={index}
                                    className="tool-card"
                                    variants={itemVariants}
                                    whileHover={{ y: -5 }}
                                >
                                    <div className="tool-card-header">
                                        <div
                                            className="tool-card-icon"
                                            style={{ background: `linear-gradient(135deg, ${tool.color}, ${tool.color}aa)` }}
                                        >
                                            <Icon size={28} />
                                        </div>
                                        <h3 className="tool-card-title">{tool.title}</h3>
                                        <span className="tool-card-category">{tool.category}</span>
                                    </div>

                                    <div className="tool-card-body">
                                        <p className="tool-card-description">{tool.description}</p>

                                        <ul className="tool-card-features">
                                            {tool.features.map((feature, i) => (
                                                <li key={i} className="tool-card-feature">
                                                    <CheckCircle2 size={16} className="tool-card-feature-icon" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>

                                        {tool.comingSoon ? (
                                            <button className="btn btn-secondary tool-card-action" disabled>
                                                Coming Soon
                                            </button>
                                        ) : (
                                            <Link to={tool.link} className="btn btn-primary tool-card-action">
                                                Use Tool
                                                <ArrowRight size={18} />
                                            </Link>
                                        )}
                                    </div>
                                </motion.div>
                            )
                        })}
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default Tools
