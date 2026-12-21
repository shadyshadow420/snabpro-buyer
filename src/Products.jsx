import { useState } from "react";
import { money } from "./order";
import Icon from "./Icon";

function ProductRow({ item, stage }) {
  const {
    id,
    clientName,
    supplierName,
    supplierSku,
    quantity,
    unit,
    unitPriceKopecks,
    lineTotalKopecks,
    shippingEta,
  } = item;
  const eta =
    stage === 3
      ? "Отгружено"
      : shippingEta?.replace("-", "–").replace(" после оплаты", "");
  return (
    <tr>
      <td>{id}</td>
      <td>{clientName}</td>
      <td>
        {supplierName ? (
          <>
            {supplierName}
            <small>Арт. {supplierSku}</small>
          </>
        ) : (
          <span className="badge">
            <Icon name="clock" />
            {stage > 1 ? "Нет в наличии" : "Ожидает подбора"}
          </span>
        )}
      </td>
      <td data-label="Количество">
        {quantity} {unit}
      </td>
      <td data-label="Цена за ед.">
        {supplierName ? money(unitPriceKopecks) : "—"}
      </td>
      <td data-label="Сумма">{supplierName ? money(lineTotalKopecks) : "—"}</td>
      <td data-label={stage === 3 ? "Отгрузка" : "Отгрузка после оплаты"}>
        {supplierName && eta ? eta : "—"}
      </td>
    </tr>
  );
}

export default function Products({ stage, items, count, total }) {
  const [filter, setFilter] = useState(0);
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const filters = ["Все", "Подобраны", stage > 1 ? "Недоступны" : "В подборе"];
  const counts = [items.length, count, items.length - count];
  const shown = items.filter((item) => {
    const matches = !filter || filter === (item.supplierName ? 1 : 2);
    return (
      matches &&
      [item.clientName, item.supplierName, item.supplierSku]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  });

  return (
    <section className="card">
      <div className="flex items-center flex-wrap md:flex-nowrap gap-3 lg:gap-[22px] p-4 sm:p-5 lg:px-7 lg:py-6">
        <h2>Состав заявки</h2>
        <div
          id="filters"
          className="flex sm:gap-1 max-md:order-3 max-md:w-full max-sm:justify-between"
        >
          {filters.map((name, i) => (
            <button
              key={name}
              onClick={() => setFilter(i)}
              aria-pressed={i === filter}
              className="rounded-lg py-2 px-1 sm:px-3 text-muted text-xs sm:text-[13px] font-semibold hover:bg-orange-50 aria-pressed:bg-[#292a2e] aria-pressed:text-white"
            >
              {name} <span className="opacity-80 sm:ml-1">{counts[i]}</span>
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 ml-auto max-sm:w-full border border-line rounded-xl py-2.5 px-3 text-muted focus-within:outline-2 outline-accent">
          <Icon name="search" />
          <input
            type="search"
            className="w-full sm:w-[170px] text-ink outline-none text-[13px]"
            placeholder="Поиск по товарам"
            aria-label="Поиск по товарам"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      <table>
        <thead>
          <tr>
            <th>№</th>
            <th>Ваша заявка</th>
            <th>Предложение поставщика</th>
            <th>Кол-во</th>
            <th>Цена за ед.</th>
            <th>Сумма</th>
            <th>Отгрузка {stage !== 3 && <span>после оплаты</span>}</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((item) => (
            <ProductRow key={item.id} item={item} stage={stage} />
          ))}
        </tbody>
      </table>
      {!shown.length && (
        <div id="empty" className="text-center py-8">
          Товары не найдены.{" "}
          <button
            className="text-orange-700"
            onClick={() => {
              setSearch("");
              setFilter(0);
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      )}
      <div className="text-right font-extrabold border-t border-line text-[15px] sm:text-lg p-5 sm:px-7">
        {count
          ? `Итого за ${count} позиций　${money(total)}`
          : "Стоимость уточняется"}
      </div>
    </section>
  );
}
