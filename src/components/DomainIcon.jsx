import { HiOutlineCalendar, HiOutlineCreditCard, HiOutlineClipboardCheck } from "react-icons/hi";
import { SiGraphql } from "react-icons/si";

const icons = {
  payments: HiOutlineCreditCard,
  assessment: HiOutlineClipboardCheck,
  scheduling: HiOutlineCalendar,
  api: SiGraphql,
};

export default function DomainIcon({ id }) {
  const Icon = icons[id];
  return (
    <span className="icon-tile" aria-hidden="true">
      {Icon && <Icon />}
    </span>
  );
}
