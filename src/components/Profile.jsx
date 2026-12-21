export default function Profile({ dialogRef, payer }) {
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
