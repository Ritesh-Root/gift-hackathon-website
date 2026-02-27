import React, { useState } from 'react';
import { TradingTerminal } from '../components/TradingTerminal';
import { getAvailableTickers } from '../services/marketService';

export default function LiveChartPage() {
    const [selectedTicker, setSelectedTicker] = useState('RELIANCE.NS');
    const [searchInput, setSearchInput] = useState('');
    const [tickers, setTickers] = useState<string[]>(getAvailableTickers());

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const t = searchInput.trim().toUpperCase();
        if (!t) return;
        const formatted = t.includes('.') ? t : `${t}.NS`;
        if (!tickers.includes(formatted)) {
            setTickers(prev => [...prev, formatted]);
        }
        setSelectedTicker(formatted);
        setSearchInput('');
    };

    return (
        <div className="animate-fade-in" style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, background: 'linear-gradient(90deg, #fff, #a5b4fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Live Market Chart
                </h1>
                <p style={{ color: '#94a3b8', marginTop: '8px' }}>
                    Track any stock in real-time. Enter a ticker to stream live price action.
                </p>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', flex: 1, scrollbarWidth: 'none' }}>
                    {tickers.slice(0, 8).map((ticker) => (
                        <button
                            key={ticker}
                            onClick={() => setSelectedTicker(ticker)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '8px',
                                border: '1px solid',
                                borderColor: selectedTicker === ticker ? '#8b5cf6' : 'rgba(255,255,255,0.1)',
                                background: selectedTicker === ticker ? 'rgba(139, 92, 246, 0.1)' : 'rgba(0,0,0,0.2)',
                                color: selectedTicker === ticker ? '#fff' : '#94a3b8',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            {ticker}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px' }}>
                    <input
                        type="text"
                        placeholder="Search NSE Ticker..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            background: 'rgba(0,0,0,0.2)',
                            color: '#fff',
                            outline: 'none'
                        }}
                    />
                    <button
                        type="submit"
                        disabled={!searchInput.trim()}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            border: 'none',
                            background: searchInput.trim() ? '#8b5cf6' : 'rgba(255,255,255,0.1)',
                            color: '#fff',
                            cursor: searchInput.trim() ? 'pointer' : 'not-allowed',
                            fontWeight: 600
                        }}
                    >
                        Search
                    </button>
                </form>
            </div>

            <TradingTerminal ticker={selectedTicker} />
        </div>
    );
}
