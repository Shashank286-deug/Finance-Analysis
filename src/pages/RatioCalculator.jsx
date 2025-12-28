import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    BarChart3,
    Calculator,
    DollarSign,
    ArrowRight,
    Info,
    TrendingUp,
    TrendingDown,
    Minus
} from 'lucide-react'

function RatioCalculator() {
    const [financialData, setFinancialData] = useState({
        // Income Statement
        revenue: 1000000,
        costOfGoodsSold: 600000,
        operatingExpenses: 200000,
        interestExpense: 20000,
        netIncome: 120000,

        // Balance Sheet
        currentAssets: 500000,
        inventory: 150000,
        totalAssets: 1500000,
        currentLiabilities: 300000,
        totalLiabilities: 800000,
        shareholdersEquity: 700000,

        // Other
        dividendsPaid: 30000,
        sharesOutstanding: 100000,
        stockPrice: 25
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFinancialData(prev => ({
            ...prev,
            [name]: parseFloat(value) || 0
        }))
    }

    // Calculate Ratios
    const ratios = {
        profitability: [
            {
                name: 'Gross Profit Margin',
                formula: '(Revenue - COGS) / Revenue',
                value: ((financialData.revenue - financialData.costOfGoodsSold) / financialData.revenue * 100).toFixed(2),
                unit: '%',
                benchmark: '40%',
                interpretation: 'Higher is better. Shows efficiency in production.'
            },
            {
                name: 'Operating Margin',
                formula: '(Revenue - COGS - OpEx) / Revenue',
                value: ((financialData.revenue - financialData.costOfGoodsSold - financialData.operatingExpenses) / financialData.revenue * 100).toFixed(2),
                unit: '%',
                benchmark: '15%',
                interpretation: 'Measures operational efficiency.'
            },
            {
                name: 'Net Profit Margin',
                formula: 'Net Income / Revenue',
                value: (financialData.netIncome / financialData.revenue * 100).toFixed(2),
                unit: '%',
                benchmark: '10%',
                interpretation: 'Overall profitability after all expenses.'
            },
            {
                name: 'Return on Assets (ROA)',
                formula: 'Net Income / Total Assets',
                value: (financialData.netIncome / financialData.totalAssets * 100).toFixed(2),
                unit: '%',
                benchmark: '5%',
                interpretation: 'How efficiently assets generate profits.'
            },
            {
                name: 'Return on Equity (ROE)',
                formula: 'Net Income / Shareholders Equity',
                value: (financialData.netIncome / financialData.shareholdersEquity * 100).toFixed(2),
                unit: '%',
                benchmark: '15%',
                interpretation: 'Returns generated for shareholders.'
            }
        ],
        liquidity: [
            {
                name: 'Current Ratio',
                formula: 'Current Assets / Current Liabilities',
                value: (financialData.currentAssets / financialData.currentLiabilities).toFixed(2),
                unit: 'x',
                benchmark: '1.5x',
                interpretation: 'Ability to pay short-term obligations.'
            },
            {
                name: 'Quick Ratio',
                formula: '(Current Assets - Inventory) / Current Liabilities',
                value: ((financialData.currentAssets - financialData.inventory) / financialData.currentLiabilities).toFixed(2),
                unit: 'x',
                benchmark: '1.0x',
                interpretation: 'Liquidity without relying on inventory.'
            },
            {
                name: 'Cash Ratio',
                formula: '(Current Assets - Inventory) / Current Liabilities',
                value: ((financialData.currentAssets - financialData.inventory) / financialData.currentLiabilities * 0.5).toFixed(2),
                unit: 'x',
                benchmark: '0.5x',
                interpretation: 'Most conservative liquidity measure.'
            }
        ],
        leverage: [
            {
                name: 'Debt-to-Equity Ratio',
                formula: 'Total Liabilities / Shareholders Equity',
                value: (financialData.totalLiabilities / financialData.shareholdersEquity).toFixed(2),
                unit: 'x',
                benchmark: '1.0x',
                interpretation: 'Lower is generally safer.'
            },
            {
                name: 'Debt-to-Assets Ratio',
                formula: 'Total Liabilities / Total Assets',
                value: (financialData.totalLiabilities / financialData.totalAssets * 100).toFixed(2),
                unit: '%',
                benchmark: '50%',
                interpretation: 'Percentage of assets financed by debt.'
            },
            {
                name: 'Interest Coverage Ratio',
                formula: 'Operating Income / Interest Expense',
                value: ((financialData.revenue - financialData.costOfGoodsSold - financialData.operatingExpenses) / financialData.interestExpense).toFixed(2),
                unit: 'x',
                benchmark: '3.0x',
                interpretation: 'Ability to pay interest on debt.'
            }
        ],
        valuation: [
            {
                name: 'Earnings Per Share (EPS)',
                formula: 'Net Income / Shares Outstanding',
                value: (financialData.netIncome / financialData.sharesOutstanding).toFixed(2),
                unit: '$',
                benchmark: 'Varies',
                interpretation: 'Profit attributable to each share.'
            },
            {
                name: 'Price-to-Earnings (P/E)',
                formula: 'Stock Price / EPS',
                value: (financialData.stockPrice / (financialData.netIncome / financialData.sharesOutstanding)).toFixed(2),
                unit: 'x',
                benchmark: '15-25x',
                interpretation: 'How much investors pay per dollar of earnings.'
            },
            {
                name: 'Dividend Payout Ratio',
                formula: 'Dividends Paid / Net Income',
                value: (financialData.dividendsPaid / financialData.netIncome * 100).toFixed(2),
                unit: '%',
                benchmark: '30-50%',
                interpretation: 'Portion of earnings paid as dividends.'
            }
        ]
    }

    const getStatusColor = (value, benchmark) => {
        const numValue = parseFloat(value)
        const numBenchmark = parseFloat(benchmark)
        if (isNaN(numBenchmark)) return 'var(--text-primary)'
        if (numValue >= numBenchmark) return 'var(--color-accent-green)'
        if (numValue >= numBenchmark * 0.7) return 'var(--color-accent-orange)'
        return 'var(--color-accent-pink)'
    }

    const inputGroups = [
        {
            title: 'Income Statement',
            fields: [
                { name: 'revenue', label: 'Revenue' },
                { name: 'costOfGoodsSold', label: 'Cost of Goods Sold' },
                { name: 'operatingExpenses', label: 'Operating Expenses' },
                { name: 'interestExpense', label: 'Interest Expense' },
                { name: 'netIncome', label: 'Net Income' }
            ]
        },
        {
            title: 'Balance Sheet',
            fields: [
                { name: 'currentAssets', label: 'Current Assets' },
                { name: 'inventory', label: 'Inventory' },
                { name: 'totalAssets', label: 'Total Assets' },
                { name: 'currentLiabilities', label: 'Current Liabilities' },
                { name: 'totalLiabilities', label: 'Total Liabilities' },
                { name: 'shareholdersEquity', label: "Shareholders' Equity" }
            ]
        },
        {
            title: 'Market Data',
            fields: [
                { name: 'dividendsPaid', label: 'Dividends Paid' },
                { name: 'sharesOutstanding', label: 'Shares Outstanding' },
                { name: 'stockPrice', label: 'Stock Price ($)' }
            ]
        }
    ]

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
                            <BarChart3 size={14} />
                            Financial Analysis
                        </span>
                        <h1 className="section-title">
                            Financial <span className="text-gradient">Ratio Calculator</span>
                        </h1>
                        <p className="section-description">
                            Calculate essential financial ratios to analyze profitability, liquidity,
                            leverage, and valuation metrics.
                        </p>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '2rem' }}>
                        {/* Input Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            style={{
                                background: 'var(--bg-surface)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-xl)',
                                padding: '1.5rem',
                                height: 'fit-content'
                            }}
                        >
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <DollarSign size={24} />
                                Financial Data
                            </h3>

                            {inputGroups.map((group, groupIndex) => (
                                <div key={group.title} style={{ marginBottom: '1.5rem' }}>
                                    <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        {group.title}
                                    </h4>
                                    {group.fields.map(field => (
                                        <div key={field.name} className="dcf-form-group" style={{ marginBottom: '0.75rem' }}>
                                            <label className="dcf-form-label">{field.label}</label>
                                            <input
                                                type="number"
                                                name={field.name}
                                                className="dcf-form-input"
                                                value={financialData[field.name]}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </motion.div>

                        {/* Ratios Display */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            {Object.entries(ratios).map(([category, categoryRatios], catIndex) => (
                                <div
                                    key={category}
                                    style={{
                                        background: 'var(--bg-surface)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: 'var(--radius-xl)',
                                        padding: '1.5rem',
                                        marginBottom: '1.5rem'
                                    }}
                                >
                                    <h3 style={{
                                        fontSize: '1.125rem',
                                        fontWeight: 600,
                                        marginBottom: '1rem',
                                        textTransform: 'capitalize',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}>
                                        {category === 'profitability' && <TrendingUp size={20} />}
                                        {category === 'liquidity' && <DollarSign size={20} />}
                                        {category === 'leverage' && <BarChart3 size={20} />}
                                        {category === 'valuation' && <Calculator size={20} />}
                                        {category} Ratios
                                    </h3>

                                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                                        {categoryRatios.map((ratio, index) => (
                                            <motion.div
                                                key={ratio.name}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: catIndex * 0.1 + index * 0.05 }}
                                                style={{
                                                    display: 'grid',
                                                    gridTemplateColumns: '1fr auto auto',
                                                    gap: '1rem',
                                                    alignItems: 'center',
                                                    padding: '1rem',
                                                    background: 'var(--bg-elevated)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '1px solid var(--border-color)'
                                                }}
                                            >
                                                <div>
                                                    <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{ratio.name}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ratio.formula}</div>
                                                </div>
                                                <div style={{ textAlign: 'right' }}>
                                                    <div style={{
                                                        fontSize: '1.25rem',
                                                        fontWeight: 700,
                                                        color: getStatusColor(ratio.value, ratio.benchmark)
                                                    }}>
                                                        {ratio.value}{ratio.unit}
                                                    </div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                                        Benchmark: {ratio.benchmark}
                                                    </div>
                                                </div>
                                                <div style={{ position: 'relative' }} title={ratio.interpretation}>
                                                    <Info size={18} style={{ color: 'var(--text-muted)', cursor: 'help' }} />
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default RatioCalculator
