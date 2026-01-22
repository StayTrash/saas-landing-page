import { Container } from "@/components/containter";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <div className="layout">
      <div className="layout-lines-conainer">
        <div className="left-line"></div>
        <div className="right-line"></div>

        <Container>
          <Navbar />
          <Hero />
        </Container>

        <div className="hero-image-container">
          <div className="horizontal-line"></div>
          <img src="/hero-ui-v6.webp"
            className="hero-image"></img>
        </div>
      </div>
    </div>
  );
}
