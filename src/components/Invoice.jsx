import Icon from "./Icon";
import { money } from "../utils/order";

export default function Invoice({ stage, count, total, invoice }) {
  const notes = [
    "Счёт появится после подбора товаров.",
    `За ${count} позиций. Сумма может измениться после подбора последнего товара.`,
    `За ${count} позиций. В PDF сохранён статус на дату выставления счёта.`,
    "Оплата получена. В PDF указан статус на дату выставления счёта.",
  ];
  return (
    <article className="card flex flex-col p-5 lg:px-7 lg:py-[26px]">
      <div className="flex items-center justify-between gap-2">
        <strong className="text-[13px] lg:text-[15px]">
          {stage === 1 ? "Предварительный итог" : "Сумма счёта"}
        </strong>
        <small
          id="paid"
          className={`rounded-full py-1 px-2.5 text-xs font-bold whitespace-nowrap ${stage === 3 ? "bg-green-50 text-green-800" : "bg-gray-100 text-gray-600"}`}
        >
          {stage === 3 ? "Оплачено" : stage ? "Не оплачено" : "Не выставлен"}
        </small>
      </div>
      <div
        id="amount"
        className="text-[30px] sm:text-[36px] font-extrabold tracking-[-1px] mt-2 mb-1"
      >
        {count ? money(total) : "Уточняется"}
      </div>
      <p className="text-muted text-[13px] mb-5 flex-1">{notes[stage]}</p>
      {count > 0 && (
        <a
          id="invoice"
          download
          href={import.meta.env.BASE_URL + invoice.filename}
          className="flex items-center gap-2 justify-center h-12 bg-accent hover:bg-orange-700 text-white rounded-xl font-extrabold text-[15px]"
        >
          <Icon name="download" />
          Скачать счёт{" "}
          <span className="text-[11px] border border-white/60 rounded px-1">
            PDF
          </span>
        </a>
      )}
    </article>
  );
}
