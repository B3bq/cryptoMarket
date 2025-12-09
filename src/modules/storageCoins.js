// taking all top 50 coins from api
export { coinsList };

let coinsList = [];

try{
        const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false"   

        const response = await fetch(url);  

        if (!response.ok) {
           throw new Error(`HTTP error! status: ${response.status}`);
        }   

        const data = await response.json(); 

        const sortedByPrice = data.sort((a, b) => b.current_price - a.current_price);

        coinsList = sortedByPrice.map(coin => ({ 
            id: coin.id,
            symbol: coin.symbol,
            name: coin.name,
            image: coin.image,
            current_price: coin.current_price,
            price_change_percentage_24h: coin.price_change_percentage_24h
        }));

    }catch(e){
        console.error("Error in storageCoins module:",e)
    }