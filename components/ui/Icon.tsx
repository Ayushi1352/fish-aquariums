import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaStar, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import {
  TbArrowRight,
  TbArrowUpRight,
  TbBox,
  TbCheck,
  TbChevronDown,
  TbClock,
  TbDroplet,
  TbFish,
  TbHeadset,
  TbHeartbeat,
  TbHeartHandshake,
  TbLayoutGrid,
  TbMail,
  TbMapPin,
  TbMenu2,
  TbMessage2,
  TbPencil,
  TbPhone,
  TbPlant2,
  TbPlus,
  TbQuote,
  TbRuler,
  TbRuler2,
  TbShieldCheck,
  TbTool,
  TbTools,
  TbUser,
  TbUserCheck,
  TbX,
} from "react-icons/tb";

// Every icon the site can use, by the name templates.json stores. A new icon is added here once.
const icons: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaStar,
  FaWhatsapp,
  FaYoutube,
  TbArrowRight,
  TbArrowUpRight,
  TbBox,
  TbCheck,
  TbChevronDown,
  TbClock,
  TbDroplet,
  TbFish,
  TbHeadset,
  TbHeartbeat,
  TbHeartHandshake,
  TbLayoutGrid,
  TbMail,
  TbMapPin,
  TbMenu2,
  TbMessage2,
  TbPencil,
  TbPhone,
  TbPlant2,
  TbPlus,
  TbQuote,
  TbRuler,
  TbRuler2,
  TbShieldCheck,
  TbTool,
  TbTools,
  TbUser,
  TbUserCheck,
  TbX,
};

type Props = {
  name: string;
  className?: string;
  // Line thickness of the outline icons (Tb); the filled icons (Fa) keep their own shape.
  strokeWidth?: number;
};

export const Icon = ({ name, className, strokeWidth }: Props) => {
  const Component = icons[name] ?? TbCheck;
  return <Component className={className} strokeWidth={name.startsWith("Tb") ? strokeWidth : undefined} aria-hidden="true" />;
};
