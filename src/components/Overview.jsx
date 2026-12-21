import Progress from "./Progress";
import Invoice from "./Invoice";

export default function Overview(props) {
  return (
    <section
      className="grid md:grid-cols-[1.8fr_1fr] lg:grid-cols-[2fr_1fr] gap-3.5 lg:gap-5 my-[18px] sm:my-[26px]"
      aria-live="polite"
    >
      <Progress {...props} />
      <Invoice {...props} />
    </section>
  );
}
