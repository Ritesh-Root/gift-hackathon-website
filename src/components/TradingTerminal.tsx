// src/components/TradingTerminal.tsx

import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useYahooLiveChart } from '../hooks/useYahooLiveChart';

interface TradingTerminalProps {
    ticker?: string;
}

export const TradingTerminal: React.FC<TradingTerminalProps> = ({
    ticker = 'RELIANCE'
}) => {
    // 1. Destructure the liveData from our custom hook
    const { liveData, error } = useYahooLiveChart(ticker);

    // 2. Update the ECharts option object, wrapped in useMemo
    const currentOption = useMemo(() => {
        return {
            title: {
                text: `${ticker} Live Price`,
                left: 'center',
                textStyle: { color: '#ffffff' }
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'cross' },
                backgroundColor: 'rgba(0,0,0,0.8)',
                borderColor: '#333',
                textStyle: { color: '#fff' }
            },
            grid: {
                left: '5%',
                right: '5%',
                bottom: '10%',
                containLabel: true
            },
            xAxis: {
                // Set type to 'time' perfectly for timestamp data
                type: 'time',
                boundaryGap: false,
                splitLine: { show: false },
                axisLabel: {
                    color: '#888',
                    formatter: (value: number) => {
                        const date = new Date(value);
                        return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
                    }
                }
            },
            yAxis: {
                type: 'value',
                scale: true, // Auto scale based on min/max of current window
                splitLine: { lineStyle: { color: '#333' } },
                axisLabel: { color: '#888' }
            },
            series: [
                {
                    name: ticker,
                    type: 'line',
                    showSymbol: false,
                    smooth: true,
                    lineStyle: {
                        color: '#00ff88',
                        width: 2
                    },
                    areaStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [
                                { offset: 0, color: 'rgba(0, 255, 136, 0.4)' },
                                { offset: 1, color: 'rgba(0, 255, 136, 0.0)' }
                            ]
                        }
                    },
                    // Map the specific format of [timestamp, price] tuple array
                    data: liveData
                }
            ],
            backgroundColor: 'transparent'
        };
    }, [liveData, ticker]);

    return (
        <div style={{ width: '100%', padding: '20px', background: '#111', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <h2 style={{ color: '#fff', margin: 0 }}>Terminal</h2>
                <div style={{ color: '#00ff88', fontWeight: 'bold' }}>
                    {liveData.length > 0 ? `₹${liveData[liveData.length - 1][1].toFixed(2)}` : 'Loading...'}
                </div>
            </div>

            {error && <div style={{ color: '#ff4444', marginBottom: '10px' }}>{error}</div>}

            <div style={{ height: '400px', width: '100%' }}>
                <ReactECharts
                    option={currentOption}
                    style={{ height: '100%', width: '100%' }}
                    notMerge={false}      // Keep false to allow smooth datastreaming transitions
                    lazyUpdate={true}
                />
            </div>
        </div>
    );
};
