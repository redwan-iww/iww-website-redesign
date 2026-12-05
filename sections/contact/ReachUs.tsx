import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon/Icon";
import { getContactPage, getSiteSettings } from "@/sanity/content";
import s from "./ReachUs.module.css";

/**
 * Other ways to reach us (11-contact section 3): white, 3 columns, no boxes:
 * "Talk to us" (phone, email, hours, support link), then one column per office.
 * Unconfirmed items (phone, hours, maps, vendor email) are hidden.
 */
export async function ReachUs() {
  const [{ reach: r }, settings] = await Promise.all([getContactPage(), getSiteSettings()]);
  const vendor = r.vendorText && r.vendorEmail ? r.vendorText.split("{email}") : undefined;

  return (
    <section className="section" aria-labelledby="reach-heading">
      <div className="container">
        <h2 id="reach-heading" className={s.title}>
          {r.heading}
        </h2>
        <div className={s.grid}>
          <div>
            <h3 className={s.colTitle}>{r.talkTitle}</h3>
            <ul role="list" className={s.rows}>
              {settings.phone && (
                <li>
                  <Icon name="phone" size={24} className={s.icon} />
                  <a href={`tel:${settings.phone.replace(/\s+/g, "")}`}>{settings.phone}</a>
                </li>
              )}
              <li>
                <Icon name="mail" size={24} className={s.icon} />
                <a href={`mailto:${settings.email}`} className={s.email}>
                  {settings.email.split("@")[0]}@<wbr />
                  {settings.email.split("@")[1]}
                </a>
              </li>
              {r.hours && (
                <li>
                  <Icon name="clock" size={24} className={s.icon} />
                  <span>{r.hours}</span>
                </li>
              )}
            </ul>
            {r.supportLink && (
              <Link href={r.supportLink.href} className={s.link}>
                {r.supportLink.label}
              </Link>
            )}
          </div>
          {settings.offices.map((o) => (
            <div key={o.name}>
              {o.map && <Image src={o.map.src} alt={o.map.alt} width={o.map.width} height={o.map.height} className={s.map} />}
              <h3 className={s.colTitle}>{o.name}</h3>
              <p className={s.address}>
                <Icon name="map-pin" size={20} className={s.icon} />
                <span>{o.address}</span>
              </p>
            </div>
          ))}
        </div>
        {vendor && (
          <p className={s.vendor}>
            {vendor[0]}
            <a href={`mailto:${r.vendorEmail}`}>{r.vendorEmail}</a>
            {vendor[1]}
          </p>
        )}
      </div>
    </section>
  );
}
