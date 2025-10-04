import Link from "next/link";
import Image from "next/image"; // Use Next Image for optimization

const footerSections = [
  {
    title: "Solutions",
    links: [
      {
        href: "/solutions/predictive-analytics",
        label: "Predictive Analytics",
      },
      { href: "/solutions/nlp", label: "Natural Language Processing" },
      { href: "/solutions/computer-vision", label: "Computer Vision" },
      // { href: "#", label: "Custom AI Solutions" },
    ],
  },
  {
    title: "Our Courses",
    links: [
      { href: "/our-courses", label: "View all Courses" },
      { href: "/our-courses/beginners", label: "For Beginners" },
      { href: "/our-courses/intermediate", label: "For Intermediate" },
      { href: "/our-courses/advanced", label: "For Advanced" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about-us", label: "About Us" },
      // { href: "#", label: "Careers" },
      { href: "/contact", label: "Contact" },
      { href: "/feedback", label: "Give us Feedback" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        href: "mailto:harshitsoni11664@gmail.com",
        label: "E-Mail",
      },
      {
        href: "https://www.linkedin.com/in/harshit-soni78/",
        label: "LinkedIn",
      },
      {
        href: "https://github.com/Harshit-Soni78",
        label: "GitHub",
      },
      // { href: "#", label: "YouTube" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t 
                 border-border/20 
                 bg-background/80 
                 backdrop-blur-lg 
                 supports-[backdrop-filter]:bg-background/50 
                 shadow-md 
                 transition-colors duration-300 
                 py-12 text-foreground"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="/logo.png"
                alt="AIPlaneTech Logo"
                width={28}
                height={28}
                className="h-7 w-7 rounded-full"
              />
              <span className="font-bold text-xl text-foreground">
                AIPlaneTech-Demo
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering organizations with cutting-edge AI solutions.<br/>
              <em>(This is Just a Demo website replica that showcase my work at AIPlaneTech.)</em>
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4 text-foreground">
                {section.title}
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/30 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} AIPlaneTech-Demo <em>(This is Just a Demo website replica that showcase my work at AIPlaneTech.)</em> All rights reserved.
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 opacity-10">
        <div className="wave-animation"></div>
      </div>
    </footer>
  );
}
