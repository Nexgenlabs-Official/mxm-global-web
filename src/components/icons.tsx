import {
  MdDashboard,
  MdPerson,
  MdCode,
  MdPayments,
  MdPublic,
  MdGridView,
  MdMail,
  MdArrowForward,
  MdCall,
  MdLocationOn,
} from "react-icons/md";

// Chip-rail icons: no color prop set, so they inherit currentColor and
// transition with the chip's text color on hover/selected state.
export function IconOverview() {
  return <MdDashboard size={16} className="shrink-0" />;
}

export function IconLeadershipChip() {
  return <MdPerson size={16} className="shrink-0" />;
}

export function IconTechnologyChip() {
  return <MdCode size={16} className="shrink-0" />;
}

export function IconFintechChip() {
  return <MdPayments size={16} className="shrink-0" />;
}

export function IconMarketAccessChip() {
  return <MdPublic size={16} className="shrink-0" />;
}

export function IconBusinessUnitsChip() {
  return <MdGridView size={16} className="shrink-0" />;
}

export function IconContactChip() {
  return <MdMail size={16} className="shrink-0" />;
}

// Feature-tile icons: fixed brand-blue, independent of any hover state.
export function IconTileTechnology() {
  return <MdCode size={22} color="var(--action-primary)" className="shrink-0" />;
}

export function IconTileFintech() {
  return <MdPayments size={22} color="var(--action-primary)" className="shrink-0" />;
}

export function IconTileMarketAccess() {
  return <MdPublic size={22} color="var(--action-primary)" className="shrink-0" />;
}

// Fixed-color utility icons.
export function IconArrowRight() {
  return <MdArrowForward size={14} color="var(--action-primary)" className="shrink-0" />;
}

export function IconPin() {
  return <MdLocationOn size={14} color="var(--text-link-inverse)" className="shrink-0" />;
}

export function IconPhone() {
  return <MdCall size={14} color="var(--text-link-inverse)" className="shrink-0" />;
}
