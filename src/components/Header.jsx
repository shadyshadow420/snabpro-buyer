import Icon from "./Icon";

export default function Header({ stage, onChange, onProfile }) {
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
