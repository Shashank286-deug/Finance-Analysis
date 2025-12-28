import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    PieChart,
    Plus,
    Trash2,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Percent,
    BarChart3,
    AlertTriangle,
    CheckCircle2,
    RefreshCw
} from 'lucide-react'

function PortfolioAnalyzer() {
    const [holdings, setHoldings] = useState([
        { id: 1, name: 'Apple Inc.', ticker: 'AAPL', shares: 50, price: 178.50, sector: 'Technology' },
        { id: 2, name: 'Microsoft Corp.', ticker: 'MSFT', shares: 30, price: 378.20, sector: 'Technology' },
        { id: 3, name: 'Johnson & Johnson', ticker: 'JNJ', shares: 25, price: 156.80, sector: 'Healthcare' },
        { id: 4, name: 'JPMorgan Chase', ticker: 'JPM', shares: 20, price: 195.40, sector: 'Financial' },
        { id: 5, name: 'Procter & Gamble', ticker: 'PG', shares: 35, price: 147.60, sector: 'Consumer Goods' }
    ])

    const [newHolding, setNewHolding] = useState({
        name: '',
        ticker: '',
        shares: '',
        price: '',
        sector: 'Technology'
    })

    const sectors = ['Technology', 'Healthcare', 'Financial', 'Consumer Goods', 'Energy', 'Utilities', 'Real Estate', 'Materials']

    const addHolding = () => {
        if (newHolding.name && newHolding.ticker && newHolding.shares && newHolding.price) {
            setHoldings([...holdings, {
                id: Date.now(),
                ...newHolding,
                shares: parseFloat(newHolding.shares),
                price: parseFloat(newHolding.price)
            }])
            setNewHolding({ name: '', ticker: '', shares: '', price: '', sector: 'Technology' })
        }
    }

    const removeHolding = (id) => {
        setHoldings(holdings.filter(h => h.id !== id))
    }

    // Calculate portfolio metrics
    const totalValue = holdings.reduce((sum, h) => sum + (h.shares * h.price), 0)

    const sectorAllocation = holdings.reduce((acc, h) => {
        const value = h.shares * h.price
        acc[h.sector] = (acc[h.sector] || 0) + value
        return acc
    }, {})

    const sectorPercentages = Object.entries(sectorAllocation).map(([sector, value]) => ({
        sector,
        value,
        percentage: (value / totalValue * 100).toFixed(1)
    })).sort((a, b) => b.value - a.value)

    // Risk metrics (simplified calculations)
    const techWeight = ((sectorAllocation['Technology'] || 0) / totalValue * 100)
    const diversificationScore = Math.min(100, Object.keys(sectorAllocation).length * 15)
    const concentrationRisk = holdings.length > 0
        ? (holdings.reduce((max, h) => Math.max(max, h.shares * h.price), 0) / totalValue * 100)
        : 0

    const getRiskLevel = () => {
        if (concentrationRisk > 40 || techWeight > 60) return { level: 'High', color: '#ef4444' }
        if (concentrationRisk > 25 || techWeight > 40) return { level: 'Medium', color: '#f59e0b' }
        return { level: 'Low', color: '#10b981' }
    }

    const risk = getRiskLevel()

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
    }

    const sectorColors = {
        'Technology': '#6366f1',
        'Healthcare': '#10b981',
        'Financial': '#f59e0b',
        'Consumer Goods': '#ec4899',
        'Energy': '#ef4444',
        'Utilities': '#8b5cf6',
        'Real Estate': '#22d3ee',
        'Materials': '#84cc16'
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
                            <PieChart size={14} />
                            Portfolio Analysis
                        </span>
                        <h1 className="section-title">
                            <span className="text-gradient">Portfolio</span> Analyzer
                        </h1>
                        <p className="section-description">
                            Analyze your investment portfolio for risk, diversification, and allocation.
                            Add your holdings to get detailed insights.
                        </p>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        {/* Left Column - Holdings */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            {/* Add New Holding */}
                            <div style={{
                                background: 'var(--bg-surface)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-xl)',
                                padding: '1.5rem',
                                marginBottom: '1.5rem'
                            }}>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Plus size={20} />
                                    Add Holding
                                </h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                    <input
                                        type="text"
                                        placeholder="Company Name"
                                        className="dcf-form-input"
                                        value={newHolding.name}
                                        onChange={(e) => setNewHolding({ ...newHolding, name: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Ticker"
                                        className="dcf-form-input"
                                        value={newHolding.ticker}
                                        onChange={(e) => setNewHolding({ ...newHolding, ticker: e.target.value.toUpperCase() })}
                                    />
                                    <input
                                        type="number"
                                        placeholder="Shares"
                                        className="dcf-form-input"
                                        value={newHolding.shares}
                                        onChange={(e) => setNewHolding({ ...newHolding, shares: e.target.value })}
                                    />
                                    <input
                                        type="number"
                                        placeholder="Price ($)"
                                        className="dcf-form-input"
                                        value={newHolding.price}
                                        onChange={(e) => setNewHolding({ ...newHolding, price: e.target.value })}
                                    />
                                    <select
                                        className="dcf-form-input"
                                        value={newHolding.sector}
                                        onChange={(e) => setNewHolding({ ...newHolding, sector: e.target.value })}
                                    >
                                        {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                    <button className="btn btn-primary" onClick={addHolding}>
                                        <Plus size={18} /> Add
                                    </button>
                                </div>
                            </div>

                            {/* Holdings List */}
                            <div style={{
                                background: 'var(--bg-surface)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-xl)',
                                padding: '1.5rem'
                            }}>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>
                                    Your Holdings ({holdings.length})
                                </h3>
                                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                    {holdings.map(holding => (
                                        <motion.div
                                            key={holding.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                padding: '1rem',
                                                background: 'var(--bg-elevated)',
                                                borderRadius: 'var(--radius-md)',
                                                marginBottom: '0.5rem',
                                                border: '1px solid var(--border-color)'
                                            }}
                                        >
                                            <div>
                                                <div style={{ fontWeight: 600 }}>{holding.name}</div>
                                                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                                    {holding.ticker} • {holding.shares} shares @ {formatCurrency(holding.price)}
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <div>
                                                    <div style={{ fontWeight: 600, color: 'var(--color-accent-green)' }}>
                                                        {formatCurrency(holding.shares * holding.price)}
                                                    </div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                                        {holding.sector}
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => removeHolding(holding.id)}
                                                    style={{
                                                        background: 'none',
                                                        border: 'none',
                                                        color: 'var(--text-muted)',
                                                        cursor: 'pointer',
                                                        padding: '0.5rem'
                                                    }}
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column - Analysis */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            {/* Portfolio Summary */}
                            <div style={{
                                background: 'var(--gradient-primary)',
                                borderRadius: 'var(--radius-xl)',
                                padding: '1.5rem',
                                marginBottom: '1.5rem',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>Total Portfolio Value</div>
                                <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{formatCurrency(totalValue)}</div>
                                <div style={{ fontSize: '0.875rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                                    <span>{holdings.length} Holdings</span>
                                    <span>•</span>
                                    <span>{Object.keys(sectorAllocation).length} Sectors</span>
                                </div>
                            </div>

                            {/* Risk Assessment */}
                            <div style={{
                                background: 'var(--bg-surface)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-xl)',
                                padding: '1.5rem',
                                marginBottom: '1.5rem'
                            }}>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <AlertTriangle size={20} />
                                    Risk Assessment
                                </h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                                    <div style={{ padding: '1rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Risk Level</div>
                                        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: risk.color }}>{risk.level}</div>
                                    </div>
                                    <div style={{ padding: '1rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Diversification</div>
                                        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: diversificationScore > 60 ? '#10b981' : '#f59e0b' }}>{diversificationScore}%</div>
                                    </div>
                                    <div style={{ padding: '1rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Concentration</div>
                                        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: concentrationRisk > 30 ? '#ef4444' : '#10b981' }}>{concentrationRisk.toFixed(1)}%</div>
                                    </div>
                                </div>
                            </div>

                            {/* Sector Allocation */}
                            <div style={{
                                background: 'var(--bg-surface)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-xl)',
                                padding: '1.5rem'
                            }}>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <PieChart size={20} />
                                    Sector Allocation
                                </h3>
                                {sectorPercentages.map((item, index) => (
                                    <div key={item.sector} style={{ marginBottom: '1rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                                            <span>{item.sector}</span>
                                            <span style={{ color: 'var(--text-muted)' }}>{item.percentage}% ({formatCurrency(item.value)})</span>
                                        </div>
                                        <div style={{ height: '8px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${item.percentage}%` }}
                                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                                style={{
                                                    height: '100%',
                                                    background: sectorColors[item.sector] || 'var(--color-primary)',
                                                    borderRadius: 'var(--radius-full)'
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default PortfolioAnalyzer
