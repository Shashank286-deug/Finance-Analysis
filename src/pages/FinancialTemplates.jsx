import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileSpreadsheet, Download, Eye, Building2, Rocket, GitMerge, TrendingUp, CheckCircle2 } from 'lucide-react'

function FinancialTemplates() {
    const [selectedTemplate, setSelectedTemplate] = useState(null)

    const templates = [
        {
            id: 1,
            icon: Building2,
            title: 'Standard Company Valuation',
            category: 'Valuation',
            description: 'Complete 3-statement model with DCF valuation for established companies.',
            features: ['Income Statement', 'Balance Sheet', 'Cash Flow', 'DCF Model', 'Sensitivity Analysis'],
            difficulty: 'Intermediate',
            downloads: 2340,
            color: '#6366f1'
        },
        {
            id: 2,
            icon: Rocket,
            title: 'Startup Valuation Model',
            category: 'Valuation',
            description: 'Multi-stage valuation for startups with scenario analysis and funding rounds.',
            features: ['Revenue Projections', 'Burn Rate Analysis', 'Funding Scenarios', 'Cap Table', 'Exit Analysis'],
            difficulty: 'Advanced',
            downloads: 1856,
            color: '#8b5cf6'
        },
        {
            id: 3,
            icon: GitMerge,
            title: 'M&A Analysis Model',
            category: 'M&A',
            description: 'Comprehensive merger and acquisition analysis with synergy modeling.',
            features: ['Acquirer/Target Analysis', 'Synergy Modeling', 'Accretion/Dilution', 'Pro-forma Statements', 'Deal Structuring'],
            difficulty: 'Advanced',
            downloads: 987,
            color: '#22d3ee'
        },
        {
            id: 4,
            icon: TrendingUp,
            title: 'LBO Analysis Model',
            category: 'Private Equity',
            description: 'Leveraged buyout model with debt schedules and returns analysis.',
            features: ['Sources & Uses', 'Debt Schedules', 'Operating Model', 'Returns Analysis', 'Exit Scenarios'],
            difficulty: 'Expert',
            downloads: 654,
            color: '#10b981'
        },
        {
            id: 5,
            icon: Building2,
            title: 'Real Estate Pro Forma',
            category: 'Real Estate',
            description: 'Property investment analysis with NOI, cap rates, and cash-on-cash returns.',
            features: ['Rental Income', 'Operating Expenses', 'NOI Calculation', 'Cap Rate Analysis', 'IRR/CoC Returns'],
            difficulty: 'Intermediate',
            downloads: 1423,
            color: '#f59e0b'
        },
        {
            id: 6,
            icon: FileSpreadsheet,
            title: 'SaaS Financial Model',
            category: 'Industry',
            description: 'Specialized model for SaaS companies with MRR, churn, and unit economics.',
            features: ['MRR/ARR Tracking', 'Churn Analysis', 'CAC/LTV Metrics', 'Cohort Analysis', 'Revenue Recognition'],
            difficulty: 'Intermediate',
            downloads: 2156,
            color: '#ec4899'
        }
    ]

    const handleDownload = (template) => {
        setSelectedTemplate(template)
        setTimeout(() => {
            alert(`Downloading ${template.title}... (In production, this would download an Excel file)`)
            setSelectedTemplate(null)
        }, 1000)
    }

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Beginner': return '#10b981'
            case 'Intermediate': return '#f59e0b'
            case 'Advanced': return '#8b5cf6'
            case 'Expert': return '#ef4444'
            default: return '#6366f1'
        }
    }

    return (
        <div className="tools-page">
            <section className="section">
                <div className="section-container">
                    <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                        <span className="section-label"><FileSpreadsheet size={14} /> Template Library</span>
                        <h1 className="section-title">Financial <span className="text-gradient">Model Templates</span></h1>
                        <p className="section-description">Professional-grade financial models for valuation, M&A, LBO, and more. Ready to use and fully customizable.</p>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '1.5rem' }}>
                        {templates.map((template, index) => {
                            const Icon = template.icon
                            return (
                                <motion.div
                                    key={template.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ y: -5 }}
                                    style={{
                                        background: 'var(--bg-surface)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: 'var(--radius-xl)',
                                        overflow: 'hidden',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', background: 'var(--gradient-surface)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                            <div style={{ width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, ${template.color}, ${template.color}aa)`, borderRadius: 'var(--radius-lg)', color: 'white' }}>
                                                <Icon size={28} />
                                            </div>
                                            <span style={{ padding: '0.25rem 0.75rem', background: getDifficultyColor(template.difficulty) + '20', color: getDifficultyColor(template.difficulty), borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600 }}>
                                                {template.difficulty}
                                            </span>
                                        </div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>{template.title}</h3>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--color-accent)' }}>{template.category}</span>
                                    </div>

                                    <div style={{ padding: '1.5rem' }}>
                                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>{template.description}</p>

                                        <div style={{ marginBottom: '1.5rem' }}>
                                            {template.features.map((feature, i) => (
                                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                                    <CheckCircle2 size={14} style={{ color: 'var(--color-accent-green)' }} />
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                                <Download size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.25rem' }} />
                                                {template.downloads.toLocaleString()} downloads
                                            </span>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button className="btn btn-secondary btn-sm" style={{ padding: '0.5rem 1rem' }}>
                                                    <Eye size={16} /> Preview
                                                </button>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    style={{ padding: '0.5rem 1rem' }}
                                                    onClick={() => handleDownload(template)}
                                                    disabled={selectedTemplate?.id === template.id}
                                                >
                                                    <Download size={16} /> {selectedTemplate?.id === template.id ? 'Downloading...' : 'Download'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default FinancialTemplates
