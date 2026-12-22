import Image from "next/image";
import { contact } from "@/data/content";
import styles from "./Footer.module.css";

const LINKS = ["Careers", "About Us", "Contact Us"];
const RESOURCES = ["Privacy Policy", "Blog"];

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <Image src="/images/logo.png" alt="InvestoXpert" width={146} height={66} />
          <p>InvestoXpert is one of the fastest growing companies in real estate arena offering comprehensive real estate solutions to fulfill myriad requirements of customers.</p>
        </div>
        <div>
          <h2>Contact Us</h2>
          <address>
            <p>C-67,2nd Floor, Sector 63, Noida, Uttar Pradesh 201301(U.P)</p>
            <a href={`tel:${contact.tel}`}>CALL US: 9880083870</a>
            <a href={`mailto:${contact.email}`}>MAIL US: {contact.email}</a>
          </address>
        </div>
        <nav aria-label="Quick links">
          <h2>Quick Links</h2>
          <ul>
            <li><a href="/">Home</a></li>
            {/* Destination pages are outside the scope of this assignment */}
            {LINKS.map((label) => <li key={label}><a href="#contact">{label}</a></li>)}
          </ul>
        </nav>
        <nav aria-label="Resources">
          <h2>Resources</h2>
          <ul>{RESOURCES.map((label) => <li key={label}><a href="#contact">{label}</a></li>)}</ul>
        </nav>
      </div>
    </footer>
  );
}
