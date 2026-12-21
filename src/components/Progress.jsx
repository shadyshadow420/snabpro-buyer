import Icon from "./Icon";
import { scenarios, stages } from "../utils/order";

export default function Progress({ stage, items, count }) {
  const [, title, message] = scenarios[stage];
  return (
    <article className="progress card flex flex-col justify-between p-5 lg:px-[34px] lg:py-[30px]">
      <div className="sm:max-w-[60%] sm:min-h-[145px]">
        <h2
          id="status"
          className="max-sm:flex max-sm:items-center max-sm:max-w-[calc(100%-85px)] max-sm:min-h-[52px] text-xl sm:text-[26px] sm:leading-normal"
        >
          {title}
        </h2>
        <p className="text-[13px] sm:text-sm leading-[1.65] text-[#544940] max-w-[385px] mt-2.5 mb-5">
          {stage === 1 && (
            <b>
              Подобрано {count} из {items.length}.{" "}
            </b>
          )}
          {message}
        </p>
      </div>
      <ol className="flex justify-between">
        {stages.map((label, i) => {
          const done = i < stage || stage === 3;
          return (
            <li
              key={label}
              className={done ? "done" : ""}
              aria-current={i === stage ? "step" : undefined}
            >
              <span>{done ? <Icon name="check" /> : i + 1}</span>
              {label}
            </li>
          );
        })}
      </ol>
    </article>
  );
}
