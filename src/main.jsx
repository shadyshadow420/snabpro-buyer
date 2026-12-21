import { StrictMode, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Header from "./Header";
import Profile from "./Profile";
import Icon from "./Icon";
import Overview from "./Overview";
import Products from "./Products";
import order from "./order.json";
import { scenarios } from "./order";
import "./style.css";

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
