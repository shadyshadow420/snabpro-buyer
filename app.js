const $ = selector => document.querySelector(selector);
const paths = {
  building: 'M3 21h18M5 21V4h10v17M15 10h5v11M9 8h2M9 12h2M9 16h2',
  down: 'M6 9l6 6 6-6',
  settings: 'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  check: 'M5 12l5 5L19 7',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2'
};
const icon = key => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
document.querySelectorAll('i').forEach(el => el.outerHTML = icon(el.dataset.icon));
const money = n => new Intl.NumberFormat('ru-RU', { style:'currency', currency:'RUB', minimumFractionDigits:0 }).format(n / 100);
const stages = ['Принята','Подбор товаров','Предложение','Отгрузка'];
const scenarios = [
  ['Принята','Заявка получена','Проверяем список товаров. Затем подберём предложения поставщиков. От вас пока ничего не требуется.'],
  ['В работе','Подбираем товары','Уточняем цену и срок отгрузки последней позиции. От вас пока ничего не требуется.'],
  ['Готова','Предложение готово','Тройник DN160/110 недоступен. Проверьте предложение по остальным товарам. Отгрузка начнётся после оплаты.'],
  ['Завершена','Товары отгружены','Все товары из счёта переданы в доставку. Тройник DN160/110 в поставку не вошёл. Действий не требуется.']
];
let items, filter = 0, stage;
function render(order) {
  stage = Number($('#scene').value);
  const [badge,title,message] = scenarios[stage];
  items = stage ? order.items : order.items.map(({id, clientName, quantity, unit}) => ({id,clientName,quantity,unit}));
  const selected = items.filter(item => item.supplierName);
  const total = selected.reduce((sum,item) => sum + item.lineTotalKopecks, 0);
  const count = selected.length;
  const shipped = stage === 3;
  $('#badge').textContent = badge;
  $('#status').textContent = title;
  $('#message').innerHTML = (stage === 1 ? `<b>Подобрано ${count} из ${items.length}.</b> ` : '') + message;
  $('ol').innerHTML = stages.map((label,i) => {
    const done = i < stage || shipped;
    return `<li class="${done ? 'done' : ''}" ${i === stage ? 'aria-current="step"' : ''}><span>${done ? icon('check') : i+1}</span>${label}</li>`;
  }).join('');
  $('#paid').textContent = shipped ? 'Оплачено' : stage ? 'Не оплачено' : 'Не выставлен';
  $('#paid').classList.toggle('green', shipped);
  $('#billTitle').textContent = stage === 1 ? 'Предварительный итог' : 'Сумма счёта';
  $('#amount').textContent = count ? money(total) : 'Уточняется';
  $('#note').textContent = ['Счёт появится после подбора товаров.', 'За 9 позиций. Сумма может измениться после подбора последнего товара.', 'За 9 позиций. В PDF сохранён статус на дату выставления счёта.', 'Оплата получена. В PDF указан статус на дату выставления счёта.'][stage];
  $('#invoice').hidden = !count;
  $('#eta').innerHTML = shipped ? 'Отгрузка' : 'Отгрузка <span>после оплаты</span>';
  $('.summary').textContent = count ? `Итого за ${count} позиций　${money(total)}` : 'Стоимость уточняется';
  $('#filters').innerHTML = ['Все','Подобраны', stage > 1 ? 'Недоступны' : 'В подборе'].map((name,i) =>
    `<button>${name} <span>${[items.length,count,items.length-count][i]}</span></button>`).join('');
  reset();
}
function reset() {
  filter = 0;
  $('input').value = '';
  rows();
}
function rows() {
  const query = $('input').value.trim().toLowerCase();
  const shown = items.filter(item => (!filter || filter === (item.supplierName ? 1 : 2)) &&
    [item.clientName,item.supplierName,item.supplierSku].join(' ').toLowerCase().includes(query));
  document.querySelectorAll('#filters button').forEach((el,i) => el.setAttribute('aria-pressed', i === filter));
  $('#empty').hidden = !!shown.length;
  $('tbody').innerHTML = shown.map(row).join('');
}
function row(item) {
  const {id,clientName,supplierName,supplierSku,quantity,unit,unitPriceKopecks,lineTotalKopecks,shippingEta} = item;
  const offer = supplierName ? `${supplierName}<small>Арт. ${supplierSku}</small>` :
    `<span class="waiting">${icon('clock')}${stage > 1 ? 'Нет в наличии' : 'Ожидает подбора'}</span>`;
  const eta = !supplierName ? '—' : stage === 3 ? 'Отгружено' : shippingEta.replace('-', '–').replace(' после оплаты','');
  return `<tr><td>${id}</td><td>${clientName}</td><td>${offer}</td>
    <td data-label="Количество">${quantity} ${unit}</td>
    <td data-label="Цена за ед.">${supplierName ? money(unitPriceKopecks) : '—'}</td>
    <td data-label="Сумма">${supplierName ? money(lineTotalKopecks) : '—'}</td>
    <td data-label="${$('#eta').textContent}">${eta}</td></tr>`;
}
function init(order) {
  $('h1').textContent = 'Заявка № ' + order.number;
  const {name,inn,kpp,address,email} = order.payer;
  $('#buyer').textContent = name;
  $('dl').innerHTML = Object.entries({'Покупатель':name,'ИНН':inn,'КПП':kpp,'Адрес':address,'Электронная почта':email})
    .map(([label,value]) => `<dt>${label}</dt><dd>${value}</dd>`).join('');
  document.querySelectorAll('[data-profile]').forEach(button => button.onclick = () => $('dialog').showModal());
  $('#invoice').href = order.invoice.filename;
  $('#scene').onchange = () => render(order);
  $('#filters').onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    filter = [...$('#filters').children].indexOf(button);
    rows();
  };
  $('input').oninput = rows;
  $('#empty button').onclick = reset;
  render(order);
  $('main').hidden = false;
}
fetch('order.json').then(response => response.json()).then(init).catch(error => {
  console.error(error);
  $('main').hidden = false;
  $('main').textContent = 'Не удалось загрузить заявку. Проверьте соединение и обновите страницу.';
});

