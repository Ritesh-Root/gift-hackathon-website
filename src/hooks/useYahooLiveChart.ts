// src/hooks/useYahooLiveChart.ts

import { useState, useEffect } from "react";

export function useYahooLiveChart(ticker: string) {
    // Tuple of [timestamp, price] suitable for ECharts Time X-Axis
    const [liveData, setLiveData] = useState<[number, number][]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;
        let intervalId: ReturnType<typeof setInterval>;

        const fetchYahooQuote = async () => {
            // Route through a free CORS proxy to avoid browser restrictions
            const url = `https://corsproxy.io/?https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?interval=1m&range=1d`;

            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Failed to fetch Yahoo quote");
                }

                const data = await response.json();

                // Yahoo Finance places the current price deep in the metadata
                const currentPrice = data?.chart?.result?.[0]?.meta?.regularMarketPrice;

                if (typeof currentPrice === "number" && isMounted) {
                    setLiveData(prev => {
                        // Keep maximum of 50 data points so the chart scrolls cleanly
                        // and the browser doesn't run out of memory.
                        return [...prev.slice(-49), [Date.now(), currentPrice]];
                    });
                    setError(null);
                }
            } catch (err) {
                if (isMounted) {
                    console.error("Yahoo Polling error:", err);
                    setError("Failed to fetch live data.");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        // 1. Call immediately on mount
        fetchYahooQuote();

        // 2. Set up interval to call every 5,000ms (5 seconds) for aggressive live refresh
        intervalId = setInterval(fetchYahooQuote, 5000);

        // 3. Clear interval on component unmount
        return () => {
            isMounted = false;
            clearInterval(intervalId);
        };
    }, [ticker]);

    return { liveData, loading, error };
}
