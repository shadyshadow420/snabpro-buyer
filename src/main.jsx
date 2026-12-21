import { StrictMode, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Icon from "./Icon";
import Overview from "./Overview";
import Products from "./Products";
import order from "./order.json";
import { scenarios } from "./order";
import "./style.css";

function Header({ stage, onChange, onProfile }) {
  return (
    <header className="bg-white border-b border-line">
      <div className="wrap flex items-center gap-2 h-[62px] sm:h-[76px]">
        <div className="flex items-center gap-2 text-[19px] sm:text-[23px] tracking-[-1px] font-extrabold">
          <svg
            className="w-7 sm:w-[35px]"
            height="36"
            viewBox="0 0 36 36"
            fill="#ff611c"
          >
            <path d="M1 9 18 0l17 9-17 9zM1 13l15 8v15L1 28zM20 21l15-8v7l-15 8zm0 11 15-8v4l-15 8z" />
          </svg>
          СнабПро
        </div>
        <span className="hidden sm:block ml-4 pl-6 border-l border-line text-muted">
          Кабинет покупателя
        </span>
        <label className="relative flex items-center gap-2 rounded-xl border border-line ml-auto px-3 py-2 text-[13px] font-semibold focus-within:outline-2 outline-accent hover:bg-orange-50">
          <Icon name="settings" />
          <span>
            Демо<span className="hidden sm:inline">режим</span>
          </span>
          <Icon name="down" />
          <select
            id="scene"
            className="absolute inset-0 w-full opacity-0"
            value={stage}
            onChange={(event) => onChange(Number(event.target.value))}
            aria-label="Демонстрация этапов заявки"
          >
            {[
              "Заявка принята",
              "Подбор товаров",
              "Предложение готово",
              "Отгружено",
            ].map((text, i) => (
              <option key={text} value={i}>
                {text}
              </option>
            ))}
          </select>
        </label>
        <button
          className="hidden sm:block ml-3 size-10 rounded-full bg-[#ffeadc] text-[#aa400b] font-extrabold hover:bg-orange-100"
          onClick={onProfile}
          aria-label="Реквизиты покупателя"
        >
          УП
        </button>
      </div>
    </header>
  );
}

function Profile({ dialogRef, payer }) {
  const fields = {
    Покупатель: payer.name,
    ИНН: payer.inn,
    КПП: payer.kpp,
    Адрес: payer.address,
    "Электронная почта": payer.email,
  };
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="profile"
      className="m-auto w-[min(420px,95vw)] rounded-2xl p-7 backdrop:bg-black/40"
    >
      <form method="dialog">
        <button className="float-right text-2xl" aria-label="Закрыть">
          ×
        </button>
      </form>
      <h2 id="profile">Реквизиты плательщика</h2>
      <dl>
        {Object.entries(fields).map(([label, value]) => (
          <div key={label} className="mt-4">
            <dt className="text-muted text-[13px]">{label}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  );
}

function App() {
  const [stage, setStage] = useState(1);
  const dialog = useRef(null);
  const openProfile = () => dialog.current.showModal();
  const items =
    stage === 0
      ? order.items.map(({ id, clientName, quantity, unit }) => ({
          id,
          clientName,
          quantity,
          unit,
        }))
      : order.items;
  const matched = items.filter((item) => item.supplierName);
  const total = matched.reduce((sum, item) => sum + item.lineTotalKopecks, 0);
  const state = { stage, items, count: matched.length, total };

  return (
    <>
      <Header stage={stage} onChange={setStage} onProfile={openProfile} />
      <main className="wrap">
        <div className="flex items-center flex-wrap gap-2 sm:gap-4 mt-6 sm:mt-[34px] mb-1.5">
          <h1 className="text-2xl sm:text-[34px] sm:leading-[1.5] tracking-[-1.3px] font-extrabold">
            Заявка № {order.number}
          </h1>
          <span className="badge">
            <span className="size-[7px] rounded-full bg-accent" />
            {scenarios[stage][0]}
          </span>
        </div>
        <button
          className="company flex items-center gap-2 text-[#565a60] font-semibold hover:text-orange-700"
          onClick={openProfile}
        >
          <Icon name="building" />
          {order.payer.name}
          <Icon name="down" />
        </button>
        <Overview {...state} invoice={order.invoice} />
        <Products key={stage} {...state} />
        <footer className="text-center text-muted py-8 text-[13px]">
          Учебная заявка · Счёт не предназначен для оплаты
        </footer>
      </main>
      <Profile dialogRef={dialog} payer={order.payer} />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
