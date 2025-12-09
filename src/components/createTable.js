import { coinsList } from "../modules/storageCoins";

export function createTable() {
    const table = document.createElement('table');
    const headerRow = document.createElement('tr');

    const headers = ['Rank', 'Name', 'Symbol', 'Price↑↓', '24h Change'];
    headers.forEach(headerText => {
        const th = document.createElement('th');
        th.textContent = headerText;
        headerRow.appendChild(th);
    });
    table.appendChild(headerRow);

    for (let i = 0; i < 10; i++) { 
        const row = document.createElement('tr');

        const rankCell = document.createElement('td');
        rankCell.textContent = i + 1;
        row.appendChild(rankCell);

        const nameCell = document.createElement('td');
        nameCell.textContent = coinsList[i]?.name || 'N/A';
        nameCell.setAttribute('name', coinsList[i]?.id || 'N/A');
        row.appendChild(nameCell);

        const symbolCell = document.createElement('td');
        symbolCell.textContent = coinsList[i]?.symbol.toUpperCase() || 'N/A';
        row.appendChild(symbolCell);
        
        const coinImg = document.createElement('img');
        coinImg.src = coinsList[i]?.image || '';
        coinImg.alt = coinsList[i]?.name || 'coin image';
        coinImg.width = 20;
        coinImg.height = 20;
        coinImg.style.marginRight = '8px';
        coinImg.style.verticalAlign = 'middle';
        nameCell.prepend(coinImg);
         
        const priceCell = document.createElement('td');
        priceCell.textContent = coinsList[i] ? `$${coinsList[i].current_price.toLocaleString()}` : 'N/A';
        row.appendChild(priceCell);

        const changeCell = document.createElement('td');
        changeCell.textContent = coinsList[i] ? `${coinsList[i].price_change_percentage_24h.toFixed(2)}%` : 'N/A';
        row.appendChild(changeCell);

        table.appendChild(row);
     }  

    return table;
}