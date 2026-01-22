const date = new Date();
const today = date.getDay();

const chart = document.querySelector(".chart");
const chartCandles = [];

async function getData() {
    const res = await fetch("data.json");
    const chartData = await res.json();

    createChart(chartData);
}

getData();

function createChart(chartData) {
    chartData.forEach((data, index) => {
        const candle = document.createElement("div");
        candle.classList.add("candle");

        if (index === 6 && today === 0) {
            console.log(index);
            candle.classList.add("active");
        }

        if (index === today - 1) {
            candle.classList.add("active");
        }

        candle.style.height = `${data.amount * 1.5}%`;

        const price = document.createElement("p");
        price.classList.add("price");
        price.textContent = `$${data.amount}`;

        const day = document.createElement("p");
        day.classList.add("day");
        day.textContent = data.day;

        candle.append(price, day);

        chart.appendChild(candle);

        chartCandles.push(candle);
    });
    activeCandle(chartCandles);
}

/**
 * Check this function
 */
function activeCandle(candleArr) {
    let active = document.querySelector(".candle.active");

    candleArr.forEach((item) => {
        item.addEventListener("click", () => {
            if (active) active.classList.remove("active");

            item.classList.add("active");
            active = item;
        });
    });
}
