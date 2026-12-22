import Image from "next/image";
import styles from "./ArticleCard.module.css";

interface Props { image: string; tag: string; title: string; text: string; source: string }

export default function ArticleCard({ image, tag, title, text, source }: Props) {
  return (
    <article className={`card ${styles.article}`}>
      <Image src={image} alt="" width={247} height={180} />
      <div className={styles.body}>
        <span className={styles.tag}>{tag}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <footer><a href="#contact" aria-label={`Read more: ${title}`}>Read more...</a><span>{source}</span></footer>
      </div>
    </article>
  );
}
