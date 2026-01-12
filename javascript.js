console.log('App is running in '+ window.location.hostname);
var $ = document.querySelector.bind(document);
var $$ = document.querySelectorAll.bind(document);

/* Get data from data.json */
let data_json = [];
fetch('./data.json')
    .then(respone => respone.json())
    .then(data => {
        /* Render Charts */
        const sectionChart = $('.section__charts');
        let chartHeight = getElementHeight(sectionChart);
        $('.section__charts').innerHTML = chartRender(data, chartHeight)
    })
    .catch(error => {
        console.error('error: ', error);
    });
 

function maxAmount(data) {
    if(!Array.isArray(data) || data.length === 0) return 0;
    return data.reduce((accValue, currValue) => {
        return (accValue > currValue.amount ? accValue : currValue.amount);
    }, data[0].amount);
};

function chartRender(data, dimensionChart) {
    /* Find max element */
    let maxElement = maxAmount(data);
    let htmls = data.map(element => {
        const bgColor = element.amount === maxElement ? 'var(--Blue_300)' : 'var(--Red_500)';
        let availableHeight = dimensionChart - 40; 
        let scale = maxElement !== 0 ? availableHeight / maxElement : 1;
        return `<div class="section__chart__item">
            <span class="chart__top">$${element.amount}</span>
            <div class="chart" style="--chart__height: ${element.amount * scale}px; background-color: ${bgColor}"
            aria-label="Spending on ${element.day}: ${element.amount}"></div>
            <span class="day">${element.day}</span>
        </div>` 
    });
       
    return html = htmls.join('');
};

function getElementHeight(htmlElement) {
    return htmlElement.getBoundingClientRect().height;
}