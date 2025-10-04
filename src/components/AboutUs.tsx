import { Code, MessageSquare, Zap } from "lucide-react"

export default function AboutUs() {
  return (
    <section id="about" className="py-10 bg-background text-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            About AIPlaneTech-Demo
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            AIPlaneTech - We are pioneering AI/ML solutions company
            dedicated to transforming businesses through innovative artificial
            intelligence technologies. <br/>
            <em>(This is Just a Demo website replica that showcase my work at AIPlaneTech.)</em>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Our Mission",
              description:
                "To democratize AI technology and make it accessible to organizations of all sizes.",
              icon: <Zap className="h-10 w-10 text-primary" />,
            },
            {
              title: "Our Expertise",
              description:
                "Specialized in developing custom AI solutions tailored to your unique business challenges.",
              icon: <Code className="h-10 w-10 text-primary" />,
            },
            {
              title: "Our Approach",
              description:
                "Collaborative partnership focused on delivering measurable results and continuous innovation.",
              icon: <MessageSquare className="h-10 w-10 text-primary" />,
            },
          ].map((item, index) => (
            <div
              key={index}
              className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* For motion effects, wrap this div with motion.div and add whileHover={{ scale: 1.03 }} */}
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    
  );
}
