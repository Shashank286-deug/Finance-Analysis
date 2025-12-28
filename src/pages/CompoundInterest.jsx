import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calculator, DollarSign, Percent, Calendar, TrendingUp, PiggyBank } from 'lucide-react'

function CompoundInterest() {
    const [inputs, setInputs] = useState({
        principal: 10000,
        monthlyContribution: 500,
        annualRate: 7,
        years: 20,
        compoundingFrequency: 12,
        inflationRate: 2.5
    })

    const [results, setResults] = useState(null)

    const compoundingOptions = [
        { value: 1, label: 'Annually' },
        { value: 4, label: 'Quarterly' },
        { value: 12, label: 'Monthly' },
        { value: 365, label: 'Daily' }
    ]

    useEffect(() => {
        const { principal, monthlyContribution, annualRate, years, compoundingFrequency, inflationRate } = inputs
        const r = annualRate / 100 / compoundingFrequency
        const n = compoundingFrequency * years
        const contributionPerPeriod = monthlyContribution * (12 / compoundingFrequency)

        const fvPrincipal = principal * Math.pow(1 + r, n)
        const fvContributions = contributionPerPeriod * ((Math.pow(1 + r, n) - 1) / r)
        const totalFutureValue = fvPrincipal + fvContributions
        const totalContributions = principal + (monthlyContribution * 12 * years)
        const totalInterest = totalFutureValue - totalContributions
        const inflationAdjustedValue = totalFutureValue / Math.pow(1 + inflationRate / 100, years)

        const yearlyBreakdown = []
        let balance = principal
        let totalContrib = principal

        for (let year = 1; year <= years; year++) {
            for (let period = 0; period < compoundingFrequency; period++) {
                balance = balance * (1 + r) + contributionPerPeriod
            }
            totalContrib += monthlyContribution * 12
            yearlyBreakdown.push({ year, balance, contributions: totalContrib, interest: balance - totalContrib })
        }

        setResults({ futureValue: totalFutureValue, totalContributions, totalInterest, inflationAdjustedValue, yearlyBreakdown })
    }, [inputs])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setInputs(prev => ({ ...prev, [name]: parseFloat(value) || 0 }))
    }

    const formatCurrency = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

    const maxBalance = results?.yearlyBreakdown?.length > 0 ? Math.max(...results.yearlyBreakdown.map(y => y.balance)) : 1

    return (
        <div className="tools-page">
            <section className="section">
                <div className="section-container">
                    <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                        <span className="section-label"><Calculator size={14} /> Investment Calculator</span>
                        <h1 className="section-title">Compound <span className="text-gradient">Interest Calculator</span></h1>
                        <p className="section-description">See the power of compound interest with regular contributions.</p>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '2rem' }}>
                        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><PiggyBank size={24} /> Investment Details</h3>

                            <div className="dcf-form-group"><label className="dcf-form-label"><DollarSign size={14} /> Initial Investment</label><input type="number" name="principal" className="dcf-form-input" value={inputs.principal} onChange={handleInputChange} /></div>
                            <div className="dcf-form-group"><label className="dcf-form-label"><DollarSign size={14} /> Monthly Contribution</label><input type="number" name="monthlyContribution" className="dcf-form-input" value={inputs.monthlyContribution} onChange={handleInputChange} /></div>
                            <div className="dcf-form-group"><label className="dcf-form-label"><Percent size={14} /> Annual Rate (%)</label><input type="number" name="annualRate" className="dcf-form-input" value={inputs.annualRate} onChange={handleInputChange} step="0.1" /></div>
                            <div className="dcf-form-group"><label className="dcf-form-label"><Calendar size={14} /> Years</label><input type="number" name="years" className="dcf-form-input" value={inputs.years} onChange={handleInputChange} min="1" max="50" /></div>
                            <div className="dcf-form-group"><label className="dcf-form-label">Compounding</label><select name="compoundingFrequency" className="dcf-form-input" value={inputs.compoundingFrequency} onChange={handleInputChange}>{compoundingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></div>
                            <div className="dcf-form-group"><label className="dcf-form-label"><Percent size={14} /> Inflation Rate (%)</label><input type="number" name="inflationRate" className="dcf-form-input" value={inputs.inflationRate} onChange={handleInputChange} step="0.1" /></div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
                            {results && (<>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ background: 'var(--gradient-primary)', borderRadius: 'var(--radius-xl)', padding: '1.5rem', textAlign: 'center' }}><div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Future Value</div><div style={{ fontSize: '2rem', fontWeight: 700 }}>{formatCurrency(results.futureValue)}</div></div>
                                    <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)', padding: '1.5rem', textAlign: 'center' }}><div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Inflation-Adjusted</div><div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-accent)' }}>{formatCurrency(results.inflationAdjustedValue)}</div></div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', textAlign: 'center' }}><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Contributions</div><div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{formatCurrency(results.totalContributions)}</div></div>
                                    <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', textAlign: 'center' }}><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Interest Earned</div><div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-accent-green)' }}>{formatCurrency(results.totalInterest)}</div></div>
                                </div>
                                <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><TrendingUp size={20} /> Growth Chart</h3>
                                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '200px', padding: '1rem 0' }}>
                                        {results.yearlyBreakdown.map((year, i) => (<motion.div key={year.year} initial={{ height: 0 }} animate={{ height: `${(year.balance / maxBalance) * 100}%` }} transition={{ duration: 0.5, delay: i * 0.02 }} style={{ flex: 1, background: 'var(--gradient-primary)', borderRadius: '4px 4px 0 0', minWidth: '8px' }} title={`Year ${year.year}: ${formatCurrency(year.balance)}`} />))}
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}><span>Year 1</span><span>Year {inputs.years}</span></div>
                                </div>
                            </>)}
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default CompoundInterest
