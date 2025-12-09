// taking values from all week


export async function fetchWeekValue(coin, signal) {
const url = `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=7`;
    try {

        const response = await fetch(url, { signal });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        return data.prices.map(pricePoint => ({
            timestamp: pricePoint[0],
            price: pricePoint[1]
        }));
    } catch (e) {
        if (e.name === 'AbortError') return null; // przerwanie
        console.error("Error in weekValue module:", e);
    }
}