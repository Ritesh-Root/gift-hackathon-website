const token = 'd6ghnipr01quah09jlsgd6ghnipr01quah09jlt0';
const symbol = 'RELIANCE.NS'; // NSE symbol
const usSymbol = 'AAPL'; // US symbol

async function test() {
    console.log('Testing US symbol...');
    const resUS = await fetch(`https://finnhub.io/api/v1/quote?symbol=${usSymbol}&token=${token}`);
    console.log('US quote:', await resUS.json());

    console.log('\nTesting Indian symbol...');
    const resIN = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${token}`);
    console.log('IN quote:', await resIN.json());

    console.log('\nTesting Indian candle...');
    const to = Math.floor(Date.now() / 1000);
    const from = to - 86400; // 1 day
    const resCandle = await fetch(`https://finnhub.io/api/v1/stock/candle?symbol=${symbol}&resolution=1&from=${from}&to=${to}&token=${token}`);
    console.log('IN candle:', await resCandle.json());
}

test();
