import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Placeholder image import - replace with your actual screenshot path
import screenshot from "@/assets/screenshot1.png";

const Showcase = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="showcase"
      className="py-20 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div
          className={`transition-all duration-700 ${
            isVisible ? "animate-fade-up opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={screenshot}
            alt="WAxion AI Screenshot"
            className="w-full max-w-6xl mx-auto h-auto rounded-2xl shadow-2xl border border-border hover:shadow-glow object-cover transition-all duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Showcase;