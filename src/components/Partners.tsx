import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Partner logo imports
import partner1Logo from "@/assets/1630560741961.jpeg";
import partner2Logo from "@/assets/logo.png";

const Partners = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  const partners = [
    { logo: partner1Logo },
    { logo: partner2Logo },
    // Add more partners here as needed
  ];

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="partners"
      className="py-20 bg-background"
    >
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "animate-fade-up opacity-100" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Nos <span className="text-primary">Partenaires</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ensemble, nous construisons l'avenir du commerce conversationnel en Afrique Centrale
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {partners.map((partner, index) => (
            <div
              key={index}
              className={`group flex items-center justify-center transition-all duration-500 ${
                isVisible ? "animate-fade-up opacity-100" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-32 h-32 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 group-hover:shadow-glow transition-all duration-300">
                <img
                  src={partner.logo}
                  alt={`Partenaire ${index + 1}`}
                  className="w-24 h-24 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;