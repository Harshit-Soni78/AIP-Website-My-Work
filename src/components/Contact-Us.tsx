import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react"; // Import icons

// Interface for individual contact methods like phone or email
interface ContactMethod {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}

// Interface for the overall contact information for an office
interface OfficeContactInfo {
  id: string; // Unique ID for key prop
  title: string; // e.g., "Our Jodhpur Office"
  icon: React.ElementType; // Main icon for the office card, e.g., MapPin
  addressLines: string[]; // Array of address lines
  contactMethods: ContactMethod[]; // Array of other contact methods
}

const officeContacts: OfficeContactInfo[] = [
  {
    id: "jodhpur-office",
    title: "Our Jodhpur Office",
    icon: MapPin,
    addressLines: ["Some address", "can be written", "at this place"],
    contactMethods: [
      {
        icon: Phone,
        label: "Call Us",
        value: "+91 8824164707",
        href: "tel:+918824164707",
      },
      {
        icon: Mail,
        label: "Mail Us",
        value: "harshitsoni11664@gmail.com",
        href: "mailto:harshitsoni11664@gmail.com",
      },
    ],
  },
  {
    id: "jaipur-office",
    title: "Our Jaipur Office",
    icon: MapPin,
    addressLines: ["Some address", "can be written", "at this place"],
    contactMethods: [
      {
        icon: Phone,
        label: "Call Us",
        value: "+91 8824164707",
        href: "tel:+918824164707",
      },
      {
        icon: Mail,
        label: "Mail Us",
        value: "harshitsoni11664@gmail.com",
        href: "mailto:harshitsoni11664@gmail.com",
      },
    ],
  },
    {
    id: "universe-office",
    title: "Our Universe Office",
    icon: MapPin,
    addressLines: ["Some address", "can be written", "at this place"],
    contactMethods: [
      {
        icon: Phone,
        label: "Call Us",
        value: "+91 8824164707",
        href: "tel:+918824164707",
      },
      {
        icon: Mail,
        label: "Mail Us",
        value: "harshitsoni11664@gmail.com",
        href: "mailto:harshitsoni11664@gmail.com",
      },
    ],
  },
];

export default function ContactUs() {
  return (
    <section
      id="contact-us" // Added an ID for potential navigation
      className="py-20 relative 
                 my-12 md:my-16
                 p-6 md:p-8 rounded-lg
                 border border-border/20  
                 bg-background/80 
                 backdrop-blur-lg
                 supports-[backdrop-filter]:bg-background/50 
                 shadow-xl 
                 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Transform Your Business with AI
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Get started today and discover how our AI solutions can drive
            innovation and growth for your organization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 mb-12">
          {officeContacts.map((office) => (
            <div
              key={office.id}
              className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              // For motion effects, wrap this div with motion.div and add whileHover={{ scale: 1.03 }}
              // and initial/animate/transition props if desired.
            >
              {/* Office Title and Main Icon */}
              <div className="flex items-start space-x-4 mb-4">
                <office.icon className="h-7 w-7 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {office.title}
                  </h3>
                  {office.addressLines.map((line, idx) => (
                    <p key={idx} className="text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Contact Methods for this office */}
              <div className="space-y-3 mt-auto pt-4 border-t border-border/20">
                {" "}
                {/* Added mt-auto to push to bottom if card height varies, and a separator */}
                {office.contactMethods.map((method, methodIdx) => (
                  <div key={methodIdx} className="flex items-start space-x-3">
                    <method.icon className="h-5 w-5 text-primary mt-1 shrink-0" />
                    <div>
                      <h4 className="font-medium text-foreground text-sm">
                        {method.label}
                      </h4>
                      {method.href ? (
                        <Link
                          href={method.href}
                          className="text-muted-foreground hover:text-primary transition-colors break-words text-sm"
                        >
                          {method.value}
                        </Link>
                      ) : (
                        <p className="text-muted-foreground break-words text-sm">
                          {method.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          {/* Use Button component with asChild prop for Link */}
          <Button
            asChild
            size="lg"
            className="px-8 py-6 text-lg shadow-lg hover:shadow-primary/30" // Keep custom padding if needed
          >
            <Link
              href="mailto:harshitsoni11664@gmail.com"
              className="flex items-center"
            >
              Send Us a Message
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
