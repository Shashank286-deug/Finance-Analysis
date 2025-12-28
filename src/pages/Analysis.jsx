import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Upload,
    FileText,
    X,
    Send,
    Bot,
    User,
    Sparkles,
    FileSpreadsheet,
    File,
    Loader2
} from 'lucide-react'

function Analysis() {
    const [files, setFiles] = useState([])
    const [isDragOver, setIsDragOver] = useState(false)
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'ai',
            content: "Hello! I'm your AI financial analyst. Upload your financial statements and I'll help you analyze them. You can ask me questions about revenue trends, profitability, cash flow, and more!"
        }
    ])
    const [inputValue, setInputValue] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const messagesEndRef = useRef(null)
    const fileInputRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsDragOver(true)
    }

    const handleDragLeave = () => {
        setIsDragOver(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragOver(false)
        const droppedFiles = Array.from(e.dataTransfer.files)
        handleFiles(droppedFiles)
    }

    const handleFileInput = (e) => {
        const selectedFiles = Array.from(e.target.files)
        handleFiles(selectedFiles)
    }

    const handleFiles = (newFiles) => {
        const validFiles = newFiles.filter(file => {
            const ext = file.name.split('.').pop().toLowerCase()
            return ['pdf', 'xlsx', 'xls', 'csv'].includes(ext)
        })

        const filesWithId = validFiles.map(file => ({
            id: Date.now() + Math.random(),
            name: file.name,
            size: file.size,
            type: file.name.split('.').pop().toLowerCase()
        }))

        setFiles(prev => [...prev, ...filesWithId])

        if (filesWithId.length > 0) {
            setMessages(prev => [...prev, {
                id: Date.now(),
                type: 'ai',
                content: `Great! I've received ${filesWithId.length} file(s): ${filesWithId.map(f => f.name).join(', ')}. I'm now analyzing the financial data. Feel free to ask me any questions about the statements!`
            }])
        }
    }

    const removeFile = (id) => {
        setFiles(prev => prev.filter(file => file.id !== id))
    }

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    }

    const getFileIcon = (type) => {
        switch (type) {
            case 'pdf':
                return <FileText size={20} />
            case 'xlsx':
            case 'xls':
                return <FileSpreadsheet size={20} />
            default:
                return <File size={20} />
        }
    }

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return

        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: inputValue
        }

        setMessages(prev => [...prev, userMessage])
        setInputValue('')
        setIsLoading(true)

        // Simulate AI response
        setTimeout(() => {
            const responses = [
                "Based on the financial statements, the company shows a strong revenue growth of 15.3% year-over-year. The gross margin has improved from 42% to 45%, indicating better cost management.",
                "Looking at the cash flow statement, operating cash flow is positive at $2.3M, which is a healthy sign. However, the free cash flow has decreased due to increased capital expenditures.",
                "The debt-to-equity ratio is 0.45, which is within the healthy range for this industry. The current ratio of 1.8 indicates good short-term liquidity.",
                "Revenue concentration shows that the top 3 customers account for 35% of total revenue. This could be a risk factor to consider for investment decisions.",
                "The company's EBITDA margin of 22% compares favorably to the industry average of 18%. This suggests operational efficiency advantages."
            ]

            const aiMessage = {
                id: Date.now(),
                type: 'ai',
                content: responses[Math.floor(Math.random() * responses.length)]
            }

            setMessages(prev => [...prev, aiMessage])
            setIsLoading(false)
        }, 1500)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    const suggestedQuestions = [
        "What's the revenue trend?",
        "Analyze profitability",
        "Show key ratios",
        "Cash flow summary"
    ]

    return (
        <div className="analysis-page">
            <section className="section">
                <div className="section-container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="section-label">
                            <Sparkles size={14} />
                            AI Analysis
                        </span>
                        <h1 className="section-title">
                            Analyze Your{' '}
                            <span className="text-gradient">Financial Statements</span>
                        </h1>
                        <p className="section-description">
                            Upload your documents and ask questions. Our AI will provide instant,
                            accurate analysis of your financial data.
                        </p>
                    </motion.div>

                    <div className="analysis-container">
                        {/* Left Column - File Upload */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div
                                className={`upload-zone ${isDragOver ? 'drag-over' : ''}`}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileInput}
                                    multiple
                                    accept=".pdf,.xlsx,.xls,.csv"
                                    style={{ display: 'none' }}
                                />

                                <div className="upload-zone-icon">
                                    <Upload size={36} />
                                </div>

                                <h3 className="upload-zone-title">
                                    Drop your files here
                                </h3>
                                <p className="upload-zone-subtitle">
                                    or click to browse
                                </p>

                                <div className="upload-zone-formats">
                                    <span className="upload-format-badge">PDF</span>
                                    <span className="upload-format-badge">Excel</span>
                                    <span className="upload-format-badge">CSV</span>
                                </div>
                            </div>

                            <AnimatePresence>
                                {files.length > 0 && (
                                    <motion.div
                                        className="uploaded-files"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                    >
                                        {files.map(file => (
                                            <motion.div
                                                key={file.id}
                                                className="uploaded-file"
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                            >
                                                <span className="uploaded-file-icon">
                                                    {getFileIcon(file.type)}
                                                </span>
                                                <div className="uploaded-file-info">
                                                    <div className="uploaded-file-name">{file.name}</div>
                                                    <div className="uploaded-file-size">{formatFileSize(file.size)}</div>
                                                </div>
                                                <button
                                                    className="uploaded-file-remove"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        removeFile(file.id)
                                                    }}
                                                >
                                                    <X size={18} />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* Right Column - Chat Interface */}
                        <motion.div
                            className="chat-container"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <div className="chat-header">
                                <div className="chat-header-avatar">
                                    <Bot size={20} />
                                </div>
                                <div className="chat-header-info">
                                    <h3>Financial AI Assistant</h3>
                                    <p>Powered by FinanceIQ</p>
                                </div>
                            </div>

                            <div className="chat-messages">
                                {messages.map(message => (
                                    <motion.div
                                        key={message.id}
                                        className={`chat-message ${message.type}`}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <div className="chat-message-avatar">
                                            {message.type === 'ai' ? <Bot size={16} /> : <User size={16} />}
                                        </div>
                                        <div className="chat-message-content">
                                            {message.content}
                                        </div>
                                    </motion.div>
                                ))}

                                {isLoading && (
                                    <motion.div
                                        className="chat-message ai"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <div className="chat-message-avatar">
                                            <Bot size={16} />
                                        </div>
                                        <div className="chat-message-content" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Loader2 size={16} className="animate-spin" style={{ animation: 'rotate 1s linear infinite' }} />
                                            Analyzing...
                                        </div>
                                    </motion.div>
                                )}

                                <div ref={messagesEndRef} />
                            </div>

                            <div className="chat-suggestions">
                                {suggestedQuestions.map((question, index) => (
                                    <button
                                        key={index}
                                        className="chat-suggestion"
                                        onClick={() => setInputValue(question)}
                                    >
                                        {question}
                                    </button>
                                ))}
                            </div>

                            <div className="chat-input-container">
                                <textarea
                                    className="chat-input"
                                    placeholder="Ask a question about your financial data..."
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    rows={1}
                                />
                                <button
                                    className="chat-send-btn"
                                    onClick={handleSendMessage}
                                    disabled={!inputValue.trim() || isLoading}
                                >
                                    <Send size={20} />
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Analysis
