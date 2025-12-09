// calculator from PLN to BTC
import { coinsList } from "../modules/storageCoins.js";
export const calcDiv = document.createElement('div');

const input = document.createElement('input');
input.type = 'number';
input.placeholder = 'Enter amount in PLN';

const header = document.createElement('h2');
header.textContent = 'PLN to BTC Calculator';
calcDiv.appendChild(header);

const calcBtn = document.createElement('button');
const result = document.createElement('p');
calcBtn.textContent = 'Calculate BTC';
calcBtn.onclick = () => {
    const plnAmount = parseFloat(input.value);
    if (isNaN(plnAmount) || plnAmount <= 0) {
        alert('Please enter a valid amount in PLN.');
        return;
    }
    result.textContent = '';

    const btcPrice =  coinsList[0]?.current_price || 0; 
    const btcAmount = plnAmount / btcPrice;
    
    result.textContent = (`With ${plnAmount} PLN, you can buy approximately ${btcAmount.toFixed(6)} BTC.`);
    calcDiv.appendChild(result);
}
calcDiv.appendChild(input);
calcDiv.appendChild(calcBtn);