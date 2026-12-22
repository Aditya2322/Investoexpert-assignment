import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" aria-label="InvestoXpert home">
        <Image className={styles.logo} src="/images/logo.png" alt="InvestoXpert - Redefining Realty" width={146} height={66} priority />
      </Link>
      {/* Point this at the contact section/page once it exists */}
      <a href="#contact" className={styles.contact}>Contact Us</a>
    </header>
  );
}
