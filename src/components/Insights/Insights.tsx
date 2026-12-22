import Carousel from "@/components/Carousel/Carousel";
import ArticleCard from "@/components/ui/ArticleCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { insights } from "@/data/content";
import styles from "./Insights.module.css";

export default function Insights() {
  return (
    <section className="section" aria-labelledby="insights-title">
      <div className="container">
        <SectionHeading id="insights-title" eyebrow="MARKET INTELLIGENCE" title="Insights That Move Markets" text="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate." />
        <Carousel label="insights" className={styles.track} step={2}>
          {insights.map(({ id, ...item }) => <ArticleCard key={id} image={`/images/insight-${id}.jpg`} tag="Market Insights" {...item} />)}
        </Carousel>
      </div>
    </section>
  );
}
