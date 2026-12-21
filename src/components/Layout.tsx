import { Outlet } from "react-router-dom";
import NavbarCrossMenu from "@/components/navbars/NavbarCrossMenu";
import FooterNewsletterReveal from "@/components/sections/footer/FooterNewsletterReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarCrossMenu
          brand="D3 Studio"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Design Platform",
              href: "#services"
            },
            {
              name: "Metrics",
              href: "#metrics-arch-bars"
            },
            {
              name: "Contact",
              href: "#contact-arch-window"
            }
          ]}
          contactLabel="mschmeltzer@d3studioai.com"
          contactHref="mailto:mschmeltzer@d3studioai.com"
          socials={[
            {
              label: "LinkedIn",
              href: "#"
            },
            {
              label: "X",
              href: "#"
            },
            {
              label: "GitHub",
              href: "#"
            }
          ]}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-10 flex min-h-svh flex-col justify-end bg-card pt-[clamp(4rem,9svh,6rem)]">
        <FooterNewsletterReveal
          brand="D3 Studio"
          socials={[
            {
              text: "LI",
              href: "#"
            },
            {
              text: "X",
              href: "#"
            },
            {
              text: "YT",
              href: "#"
            }
          ]}
          message="Ready to transform your workflow with our design platform?"
          messageMuted="Empower product teams to design, prototype, and scale cohesive visual systems with D3 Studio."
          email="mschmeltzer@d3studioai.com"
          newsletterTitle="Stay updated with design platform releases"
          newsletterDescription="Monthly updates on canvas design tools, design system tokens, and interactive prototyping features."
          submitText="Subscribe"
          links={[
            {
              text: "About",
              href: "#about"
            },
            {
              text: "Design Platform",
              href: "#services"
            },
            {
              text: "FAQ",
              href: "#faq"
            },
            {
              text: "Contact",
              href: "#contact-arch-window"
            }
          ]}
          copyright="© 2026 D3 Studio. All rights reserved."
          namePlaceholder="Your Name"
          emailPlaceholder="Your Email Address"
          successText="Thank you for subscribing to D3 Studio design platform updates."
          sendingText="Sending..."
          errorText="Submission failed. Please try again."
        />
      </footer>
    </div>
  );
}
