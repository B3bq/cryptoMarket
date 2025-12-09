import "./style.css";
import { createTable } from "./components/createTable";
import { calcDiv } from "./components/calcBTC";
import { createChart } from "./components/createChart";

const app = document.getElementById('app');
const table = createTable();
app.appendChild(table);

app.appendChild(calcDiv);

const coinNames = document.querySelectorAll('[name]');

// tworzenie wykresu po kliknięciu na nazwę monety
let abortController = null;
let chart = null;

coinNames.forEach(coinName => {
    coinName.addEventListener('click', async () => {
        const coin = coinName.getAttribute('name');

        if (abortController) {
            abortController.abort();
        }
        abortController = new AbortController();

        if(chart){
            chart.chart.destroy();
            chart.canvas.remove();
        }

        chart = await createChart(coin, abortController.signal);

        if(!chart) return;

        app.appendChild(chart.canvas);
    });
});

// sortowanie tabeli po kliknięciu na nagłówek ceny
let sortDirection = 'desc';
const priceHeader = document.querySelector('th:nth-child(4)');

priceHeader.style.cursor = 'pointer';

priceHeader.addEventListener('click', () => {
    const tableBody = app.querySelector('table');
    const rows = Array.from(tableBody.querySelectorAll('tr')).slice(1); // pomijamy nagłówek

    rows.sort((a, b) => {
        const priceA = parseFloat(a.children[3].textContent.replace('$', '').replace(/,/g, ''));
        const priceB = parseFloat(b.children[3].textContent.replace('$', '').replace(/,/g, ''));

        return sortDirection === 'asc' ? priceA - priceB : priceB - priceA;
    });

    rows.sort((a, b) => {
        const numberA = a.children[0].textContent;
        const numberB = b.children[0].textContent;
        return sortDirection === 'asc' ? numberA - numberB : numberB - numberA;
    });

    // usuwanie istniejących wierszy
    rows.forEach(row => tableBody.removeChild(row));

    // dodawanie posortowanych wierszy
    rows.forEach(row => tableBody.appendChild(row));

    // zmiana kierunku sortowania na następny raz
    sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    priceHeader.textContent = sortDirection === 'asc' ? 'Price↑' : 'Price↓';
});