import { CheckCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Process = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation();
  
  const steps = [
  {
    number: "01",
    title: "Choisissez votre offre",
    description: "Parcourez nos formules et sélectionnez celle qui correspond à vos besoins : nombre de messages, fonctionnalités disponibles et niveau de personnalisation.",
  },
  {
    number: "02",
    title: "Remplissez le formulaire",
    description: "Complétez un court formulaire en ligne pour lancer votre demande. Les informations collectées nous permettent de préparer votre dossier rapidement.",
  },
  {
    number: "03",
    title: "Prise de contact personnalisée",
    description: "Notre équipe support reçoit automatiquement votre demande par email. Nous vous contactons ensuite (email, appel ou WhatsApp) pour valider les informations liées à votre entreprise ou votre activité.",
  },
  {
    number: "04",
    title: "Installation et configuration",
    description: "Nos experts installent et connectent votre chatbot à WhatsApp, configurent son environnement et s’assurent que tout fonctionne correctement.",
  },
  {
    number: "05",
    title: "Personnalisation de l’assistant",
    description: "Nous travaillons avec vous pour définir le nom, la mission, le style de communication et les réponses adaptées à vos clients.",
  },
  {
    number: "06",
    title: "Votre assistant entre en action",
    description: "Votre chatbot WAxion AI est opérationnel ! Il engage vos clients, prend des rendez-vous et gère vos échanges 24h/24 et 7j/7.",
  },
];


 return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="process"
      className="py-24 bg-gradient-hero relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible ? "animate-fade-up opacity-100" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Processus en{" "}
            <span className="text-primary bg-gradient-primary bg-clip-text text-transparent">
              6 étapes simples
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            De la commande à la mise en ligne, nous vous accompagnons à chaque étape avec une expérience fluide et professionnelle.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent transform -translate-y-1/2 animate-pulse-slow" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative group transition-all duration-700 ${
                  isVisible ? "animate-slide-in opacity-100" : "opacity-0"
                }`}
                style={{
                  animationDelay: `${index * 150}ms`,
                  transformOrigin: index % 2 === 0 ? "left" : "right",
                }}
              >
                <div className="bg-card rounded-2xl p-8 border border-primary/20 hover:border-primary/80 transition-all duration-500 hover:shadow-glow hover:scale-105 hover:-rotate-1">
                  <div className="flex items-start space-x-6">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-2xl group-hover:shadow-lg transition-all duration-300">
                        {step.number}
                      </div>
                      {index < steps.length - 1 && (
                        <div className="lg:hidden absolute top-16 left-1/2 transform -translate-x-1/2 w-0.5 h-24 bg-gradient-to-b from-primary to-transparent" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-3">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Success checkmark on hover */}
                <div className="absolute -top-3 -right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <CheckCircle className="w-8 h-8 text-primary bg-card rounded-full p-1 shadow-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;