import { SiWhatsapp } from "react-icons/si";
import { TbPhone, TbMapPin } from "react-icons/tb";
import { me } from "./data";

// Change these two lines
const phone = "+92 307 9794838";
const location = "Daska, Punjab, Pakistan";

export default function ContactExtras() {
  const digits = phone.replace(/\D/g, "");
  return <>
    <p className="actions">
      <a className="btn" href={`https://wa.me/${digits}?text=${encodeURIComponent("Hi Hassan, I saw your portfolio and would like to talk.")}`} target="_blank" rel="noreferrer"><SiWhatsapp /> WhatsApp</a>
      <a className="btn alt" href={`tel:+${digits}`}><TbPhone /> {phone}</a>
    </p>
    <div style={{ borderTop: "1px solid #d5dde6", marginTop: "2rem", paddingTop: "1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: ".8rem" }}>
      <strong>{me.name}</strong>
      <span><TbMapPin /> {location}</span>
      <span>© {new Date().getFullYear()} All rights reserved</span>
    </div>
  </>;
}