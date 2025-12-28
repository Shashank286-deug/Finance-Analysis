import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
    TrendingUp,
    Calculator,
    DollarSign,
    Percent,
    Calendar,
    BarChart3,
    Download,
    RefreshCw,
    Info,
    Loader2
} from 'lucide-react'

function DCFModel() {
    const [formData, setFormData] = useState({
        companyName: '',
        currentRevenue: 1000000,
        revenueGrowthRate: 10,
        operatingMargin: 15,
        taxRate: 25,
        discountRate: 10,
        terminalGrowthRate: 3,
        projectionYears: 5
    })

    const [results, setResults] = useState(null)
    const [isCalculating, setIsCalculating] = useState(false)

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'companyName' ? value : parseFloat(value) || 0
        }))
    }

    const calculateDCF = async () => {
        setIsCalculating(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        const {
            currentRevenue,
            revenueGrowthRate,
            operatingMargin,
            taxRate,
            discountRate,
            terminalGrowthRate,
            projectionYears
        } = formData

        // Calculate projected cash flows
        const cashFlows = []
        let revenue = currentRevenue
        let totalPV = 0

        for (let i = 1; i <= projectionYears; i++) {
            revenue = revenue * (1 + revenueGrowthRate / 100)
            const operatingIncome = revenue * (operatingMargin / 100)
            const afterTaxCashFlow = operatingIncome * (1 - taxRate / 100)
            const discountFactor = Math.pow(1 + discountRate / 100, i)
            const presentValue = afterTaxCashFlow / discountFactor

            cashFlows.push({
                year: i,
                revenue: revenue,
                cashFlow: afterTaxCashFlow,
                presentValue: presentValue
            })

            totalPV += presentValue
        }

        // Calculate terminal value
        const lastCashFlow = cashFlows[cashFlows.length - 1].cashFlow
        const terminalValue = (lastCashFlow * (1 + terminalGrowthRate / 100)) /
            ((discountRate - terminalGrowthRate) / 100)
        const terminalValuePV = terminalValue / Math.pow(1 + discountRate / 100, projectionYears)

        const intrinsicValue = totalPV + terminalValuePV

        setResults({
            intrinsicValue,
            presentValueCashFlows: totalPV,
            terminalValue: terminalValuePV,
            cashFlows,
            assumptions: {
                revenueGrowthRate,
                operatingMargin,
                discountRate,
                terminalGrowthRate
            }
        })

        setIsCalculating(false)
    }

    const formatCurrency = (value) => {
        if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
        if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
        if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`
        return `$${value.toFixed(2)}`
    }

    return (
        <div className="dcf-page">
            <section className="section">
                <div className="section-container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="section-label">
                            <TrendingUp size={14} />
                            Valuation Tool
                        </span>
                        <h1 className="section-title">
                            Professional{' '}
                            <span className="text-gradient">DCF Model</span>
                        </h1>
                        <p className="section-description">
                            Generate real-time Discounted Cash Flow valuations with customizable
                            assumptions. Get professional-grade analysis in seconds.
                        </p>
                    </motion.div>

                    <div className="dcf-container">
                        {/* Input Form */}
                        <motion.div
                            className="dcf-form"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h2 className="dcf-form-title">
                                <Calculator size={24} />
                                Model Assumptions
                            </h2>

                            <div className="dcf-form-group">
                                <label className="dcf-form-label">Company Name</label>
                                <input
                                    type="text"
                                    name="companyName"
                                    className="dcf-form-input"
                                    placeholder="Enter company name"
                                    value={formData.companyName}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="dcf-form-group">
                                <label className="dcf-form-label">
                                    <DollarSign size={14} style={{ display: 'inline' }} />
                                    Current Annual Revenue ($)
                                </label>
                                <input
                                    type="number"
                                    name="currentRevenue"
                                    className="dcf-form-input"
                                    value={formData.currentRevenue}
                                    onChange={handleInputChange}
                                />
                                <p className="dcf-form-hint">Enter the company's current annual revenue</p>
                            </div>

                            <div className="dcf-form-group">
                                <label className="dcf-form-label">
                                    <Percent size={14} style={{ display: 'inline' }} />
                                    Revenue Growth Rate (%)
                                </label>
                                <input
                                    type="number"
                                    name="revenueGrowthRate"
                                    className="dcf-form-input"
                                    value={formData.revenueGrowthRate}
                                    onChange={handleInputChange}
                                    step="0.1"
                                />
                            </div>

                            <div className="dcf-form-group">
                                <label className="dcf-form-label">Operating Margin (%)</label>
                                <input
                                    type="number"
                                    name="operatingMargin"
                                    className="dcf-form-input"
                                    value={formData.operatingMargin}
                                    onChange={handleInputChange}
                                    step="0.1"
                                />
                            </div>

                            <div className="dcf-form-group">
                                <label className="dcf-form-label">Tax Rate (%)</label>
                                <input
                                    type="number"
                                    name="taxRate"
                                    className="dcf-form-input"
                                    value={formData.taxRate}
                                    onChange={handleInputChange}
                                    step="0.1"
                                />
                            </div>

                            <div className="dcf-form-group">
                                <label className="dcf-form-label">Discount Rate / WACC (%)</label>
                                <input
                                    type="number"
                                    name="discountRate"
                                    className="dcf-form-input"
                                    value={formData.discountRate}
                                    onChange={handleInputChange}
                                    step="0.1"
                                />
                                <p className="dcf-form-hint">Weighted Average Cost of Capital</p>
                            </div>

                            <div className="dcf-form-group">
                                <label className="dcf-form-label">Terminal Growth Rate (%)</label>
                                <input
                                    type="number"
                                    name="terminalGrowthRate"
                                    className="dcf-form-input"
                                    value={formData.terminalGrowthRate}
                                    onChange={handleInputChange}
                                    step="0.1"
                                />
                            </div>

                            <div className="dcf-form-group">
                                <label className="dcf-form-label">
                                    <Calendar size={14} style={{ display: 'inline' }} />
                                    Projection Period (Years)
                                </label>
                                <input
                                    type="number"
                                    name="projectionYears"
                                    className="dcf-form-input"
                                    value={formData.projectionYears}
                                    onChange={handleInputChange}
                                    min="1"
                                    max="10"
                                />
                            </div>

                            <button
                                className="btn btn-primary"
                                onClick={calculateDCF}
                                disabled={isCalculating}
                                style={{ width: '100%', marginTop: '1rem' }}
                            >
                                {isCalculating ? (
                                    <>
                                        <Loader2 size={20} style={{ animation: 'rotate 1s linear infinite' }} />
                                        Calculating...
                                    </>
                                ) : (
                                    <>
                                        <Calculator size={20} />
                                        Calculate Valuation
                                    </>
                                )}
                            </button>
                        </motion.div>

                        {/* Results */}
                        <motion.div
                            className="dcf-results"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <div className="dcf-results-header">
                                <h2 className="dcf-results-title">
                                    <BarChart3 size={24} />
                                    Valuation Results
                                </h2>
                                {results && (
                                    <button className="btn btn-secondary btn-sm">
                                        <Download size={16} />
                                        Export
                                    </button>
                                )}
                            </div>

                            {!results ? (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '4rem 2rem',
                                    color: 'var(--text-muted)'
                                }}>
                                    <BarChart3 size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                                    <p>Enter your assumptions and click "Calculate Valuation" to see results</p>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <div className="dcf-value-card">
                                        <div className="dcf-value-label">Intrinsic Value (Enterprise)</div>
                                        <div className="dcf-value-amount">
                                            {formatCurrency(results.intrinsicValue)}
                                        </div>
                                    </div>

                                    <div className="dcf-breakdown">
                                        <div className="dcf-breakdown-item">
                                            <div className="dcf-breakdown-label">PV of Cash Flows</div>
                                            <div className="dcf-breakdown-value">
                                                {formatCurrency(results.presentValueCashFlows)}
                                            </div>
                                        </div>
                                        <div className="dcf-breakdown-item">
                                            <div className="dcf-breakdown-label">PV of Terminal Value</div>
                                            <div className="dcf-breakdown-value">
                                                {formatCurrency(results.terminalValue)}
                                            </div>
                                        </div>
                                        <div className="dcf-breakdown-item">
                                            <div className="dcf-breakdown-label">Discount Rate</div>
                                            <div className="dcf-breakdown-value">
                                                {results.assumptions.discountRate}%
                                            </div>
                                        </div>
                                        <div className="dcf-breakdown-item">
                                            <div className="dcf-breakdown-label">Terminal Growth</div>
                                            <div className="dcf-breakdown-value">
                                                {results.assumptions.terminalGrowthRate}%
                                            </div>
                                        </div>
                                    </div>

                                    {/* Cash Flow Table */}
                                    <div style={{ marginTop: '2rem' }}>
                                        <h3 style={{
                                            fontSize: '1rem',
                                            fontWeight: 600,
                                            marginBottom: '1rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <TrendingUp size={18} />
                                            Projected Cash Flows
                                        </h3>
                                        <div style={{
                                            overflowX: 'auto',
                                            background: 'var(--bg-elevated)',
                                            borderRadius: 'var(--radius-lg)',
                                            border: '1px solid var(--border-color)'
                                        }}>
                                            <table style={{
                                                width: '100%',
                                                borderCollapse: 'collapse',
                                                fontSize: '0.875rem'
                                            }}>
                                                <thead>
                                                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                                        <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-muted)' }}>Year</th>
                                                        <th style={{ padding: '1rem', textAlign: 'right', color: 'var(--text-muted)' }}>Revenue</th>
                                                        <th style={{ padding: '1rem', textAlign: 'right', color: 'var(--text-muted)' }}>Cash Flow</th>
                                                        <th style={{ padding: '1rem', textAlign: 'right', color: 'var(--text-muted)' }}>Present Value</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {results.cashFlows.map((cf, index) => (
                                                        <tr
                                                            key={index}
                                                            style={{ borderBottom: '1px solid var(--border-color)' }}
                                                        >
                                                            <td style={{ padding: '1rem', fontWeight: 500 }}>Year {cf.year}</td>
                                                            <td style={{ padding: '1rem', textAlign: 'right' }}>{formatCurrency(cf.revenue)}</td>
                                                            <td style={{ padding: '1rem', textAlign: 'right' }}>{formatCurrency(cf.cashFlow)}</td>
                                                            <td style={{ padding: '1rem', textAlign: 'right', color: 'var(--color-accent-green)' }}>
                                                                {formatCurrency(cf.presentValue)}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <div style={{
                                        marginTop: '1.5rem',
                                        padding: '1rem',
                                        background: 'rgba(99, 102, 241, 0.1)',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid rgba(99, 102, 241, 0.2)',
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: '0.75rem',
                                        fontSize: '0.875rem',
                                        color: 'var(--text-secondary)'
                                    }}>
                                        <Info size={18} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--color-primary)' }} />
                                        <p>
                                            This DCF model provides an estimate based on simplified assumptions.
                                            For investment decisions, consider additional factors such as debt,
                                            minority interests, and market conditions.
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default DCFModel
