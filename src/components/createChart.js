import { fetchWeekValue }  from "../modules/weekValue";
import  Chart  from 'chart.js/auto';

Object.defineProperty(String.prototype, 'capitalize', {
  value: function() {
    return this.charAt(0).toUpperCase() + this.slice(1);
  },
  enumerable: false
});


export async function createChart(coin, signal) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    const weekValue = await fetchWeekValue(coin, signal);
    if(!weekValue) return null; // przerwanie

    const daily = new Map();
    weekValue.forEach(({timestamp, price}) => {
        let date = new Date(timestamp).toISOString().slice(0, 10);

        daily.set(date, price);
    });

    const dates = [...daily.keys()];
    const values = [...daily.values()];
    
    const minAllowed = dates[1];
    const minAllowedDate = new Date(minAllowed);
    const labels = dates.filter(d => new Date(d) >= minAllowedDate);
    const datas = values.slice(dates.length - labels.length);

    const data = {
        labels: labels,
        datasets: [{
            label: `${coin.capitalize()} Price (USD)`,
            data: datas,
            borderColor: 'rgba(23, 185, 77, 1)',
            backgroundColor: 'rgba(62, 179, 68, 0.2)',
            fill: true,
            tension: 0.1
        }]
    };

    const config = {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: ' top',
                    labels: {
                        color: 'aliceblue'
                    }
                },
                title: {
                    display: true,
                    text: `${coin.capitalize()} Price Over the Past Week`,
                    color: 'aliceblue'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Date',
                        color: 'aliceblue'
                    },
                    grid: {
                        color: 'rgb(149, 149, 150)'
                    },
                    ticks: {
                        color: 'aliceblue'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Price in USD',
                        color: 'aliceblue'
                    },
                    grid: {
                        color: 'rgb(149, 149, 150)'
                    },
                    ticks: {
                        color: 'aliceblue'
                    },
                    beginAtZero: false
                }
            }
        },
    };

    const chart = new Chart(ctx, config);
    return {canvas, chart};
}