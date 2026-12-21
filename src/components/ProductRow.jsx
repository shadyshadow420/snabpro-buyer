import Icon from "./Icon";
import { money } from "../utils/order";

export default function ProductRow({ item, stage }) {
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
