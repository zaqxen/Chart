const examples = [
    {name:'Store sales', metric:'Orders', series:['Online','In store'],
     values:[[320,180],[485,250],[365,195],[590,340],[510,280],[730,410]]},
    {name:'Web traffic', metric:'Visits', series:['Mobile','Desktop'],
     values:[[850,520],[690,630],[1200,840],[1080,730],[1530,820],[1310,960]]},
    {name:'Music streams', metric:'Streams', series:['Free','Premium'],
     values:[[560,310],[640,420],[940,660],[700,510],[620,465],[1170,795]]}
];
const months = ['Jan','Feb','Mar','Apr','May','Jun'];
const types = {line:'Line',bar:'Column',pie:'Doughnut',group:'Grouped'};
const dashboard = document.querySelector('section');
const menu = document.querySelectorAll('nav button');
const dialog = document.querySelector('dialog');
const table = dialog.querySelector('table');
const form = dialog.querySelector('form');
let active, previous;
const datasets = examples.map(example => structuredClone(example.values));

for (const [type,label] of Object.entries(types)) {
    const card = document.createElement('article');
    card.innerHTML = `<div><h2></h2><span>${label}</span></div><canvas data-type="${type}" role="img"></canvas>`;
    dashboard.append(card);
}
function render() {
    const {name,metric,series} = examples[active];
    const rows = datasets[active].map((pair,i) => [months[i],...pair]);
    const titles = {line:metric+' over time',bar:series[0]+' '+metric.toLowerCase(),
        pie:'Share by month',group:series.join(' vs. ')};
    document.querySelector('#summary').textContent = name+' · Jan – Jun · '+rows.reduce((sum,[,a,b])=>sum+a+b,0).toLocaleString()+' '+metric.toLowerCase();
    dashboard.querySelectorAll('canvas').forEach(canvas => {
        const type = canvas.dataset.type;
        canvas.parentNode.querySelector('h2').textContent = titles[type];
        const description = rows.map(([month,a,b]) => {
            const value = type==='group' ? series[0]+' '+a+', '+series[1]+' '+b : type==='bar' ? a : a+b;
            return month+' '+value;
        });
        canvas.setAttribute('aria-label',titles[type]+'. '+description.join('. '));
        drawChart(canvas,type,rows,series);
    });
}
function select(index) {
    active = index;
    menu.forEach((button,i) => button.setAttribute('aria-pressed',i===index));
    render();
}
menu.forEach((button,i) => button.onclick = () => select(i));
document.querySelector('#random').onclick = () => {
    datasets[active] = months.map(() => [1,2].map(()=>Math.floor(Math.random()*950)+50));
    render();
};
function populate() {
    const {series} = examples[active];
    table.innerHTML = '<tr><th>Month</th>'+series.map(s=>`<th>${s}</th>`).join('')+'</tr>';
    datasets[active].forEach((pair,i) => {
        const row = table.insertRow();
        row.insertCell().textContent = months[i];
        pair.forEach((value,j) => {
            row.insertCell().innerHTML = `<input aria-label="${months[i]} ${series[j]}" type="number" min="0" max="9999" required value="${value}">`;
        });
    });
}
document.querySelector('#edit').onclick = () => {
    previous = datasets[active];
    populate();
    dialog.showModal();
};
form.oninput = () => {
    if (!form.checkValidity()) return;
    datasets[active] = Array.from(table.rows).slice(1).map(row =>
        Array.from(row.querySelectorAll('input'),input=>input.valueAsNumber));
    render();
};
document.querySelector('#reset').onclick = () => {
    datasets[active] = structuredClone(examples[active].values);
    populate();
    render();
};
function cancelEdit() {
    datasets[active] = previous;
    dialog.close();
    render();
}
document.querySelector('#cancel').onclick = cancelEdit;
dialog.oncancel = event => {
    event.preventDefault();
    cancelEdit();
};
form.onsubmit = event => {
    event.preventDefault();
    dialog.close('done');
};
select(0);
new ResizeObserver(render).observe(dashboard);
window.addEventListener('resize',render);
