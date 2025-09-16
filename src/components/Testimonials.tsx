import { Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Placeholder image imports - replace these with the actual image paths you provide
import marieProfile from "@/assets/marie-dubois.jpg";
import jeanProfile from "@/assets/jean-mbarga.jpg";
import aissaProfile from "@/assets/aissa-traore.jpg";

const Testimonials = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Propriétaire, Boutique Libreville",
      quote: "WAxion AI a transformé ma boutique ! Mes clients adorent la simplicité des commandes sur WhatsApp, et je gagne un temps fou.",
      rating: 5,
      image: marieProfile,
    },
    {
      name: "Jean Mbarga",
      role: "Manager, Restaurant La Saveur",
      quote: "La prise de rendez-vous automatisée est un game-changer. Fini les appels interminables, tout est fluide !",
      rating: 4,
      image: jeanProfile,
    },
    {
      name: "Aïssa Traoré",
      role: "Entrepreneur, E-commerce",
      quote: "Les statistiques détaillées m'ont aidé à mieux comprendre mes clients. Mes ventes ont augmenté de 30% !",
      rating: 5,
      image: aissaProfile,
    },
  ];

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="testimonials"
      className="py-20 bg-background"
    >
      <div className="container mx-auto px-4">
        <div
          className={`max-w-4xl mx-auto text-center mb-16 transition-all duration-700 ${
            isVisible ? 'animate-fade-up opacity-100' : 'opacity-0'
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Ce que disent nos <span className="text-primary">clients</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Découvrez comment WAxion AI aide les entreprises à réussir sur WhatsApp
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative bg-card hover:bg-card/80 rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-glow ${
                isVisible ? 'animate-fade-up opacity-100' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-colors">
                <Quote className="w-6 h-6 text-primary" />
              </div>
              <p className="text-muted-foreground mb-4">{testimonial.quote}</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={`${testimonial.name} profile`}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.357 2.44a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.357-2.44a1 1 0 00-1.175 0l-3.357 2.44c-.784.57-1.84-.197-1.54-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.31 9.397c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.286-3.97z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;