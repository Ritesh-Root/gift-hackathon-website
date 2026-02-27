// src/hooks/useLiveGrowwChart.ts

import { useState, useEffect } from "react";
import { getLiveQuote } from "../services/growwService";

export function useLiveGrowwChart(ticker: string) {
    // Tuple of [timestamp, price] suitable for ECharts Time X-Axis
    const [liveData, setLiveData] = useState<[number, number][]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;
        let intervalId: ReturnType<typeof setInterval>;

        const pollData = async () => {
            try {
                const data = await getLiveQuote(ticker);
                if (data && isMounted) {
                    // CRITICAL: Immutable state update so ECharts detects the change
                    setLiveData(prev => [...prev, [Date.now(), data.ltp]]);
                    setError(null);
                }
            } catch (err) {
                if (isMounted) {
                    console.error("Polling error:", err);
                    setError("Failed to fetch live data.");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        // 1. Call immediately on mount
        pollData();

        // 2. Set up interval to call every 3000ms (3 seconds)
        intervalId = setInterval(pollData, 3000);

        // 3. Clear interval on component unmount to prevent leaks
        return () => {
            isMounted = false;
            clearInterval(intervalId);
        };
    }, [ticker]);

    return { liveData, loading, error };
}
