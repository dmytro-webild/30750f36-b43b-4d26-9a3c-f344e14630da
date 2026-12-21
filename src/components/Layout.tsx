import { Outlet } from "react-router-dom";
import NavbarCrossMenu from "@/components/navbars/NavbarCrossMenu";
import FooterNewsletterReveal from "@/components/sections/footer/FooterNewsletterReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarCrossMenu
          brand="D3 Studio AI"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Platform Solutions",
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
          brand="D3 Studio AI"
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
          message="Ready to streamline complex documentation and win more bids?"
          messageMuted="Transform technical specifications and contracts into automated compliance matrices and strategic insights with D3 Studio AI."
          email="mschmeltzer@d3studioai.com"
          newsletterTitle="Stay ahead with strategic software insights"
          newsletterDescription="Monthly updates on AI documentation analysis, compliance automation, and enterprise platform features."
          submitText="Subscribe"
          links={[
            {
              text: "About",
              href: "#about"
            },
            {
              text: "Platform",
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
          copyright="© 2026 D3 Studio AI. All rights reserved."
          namePlaceholder="Your Name"
          emailPlaceholder="Your Email Address"
          successText="Thank you for subscribing to D3 Studio AI updates."
          sendingText="Sending..."
          errorText="Submission failed. Please try again."
        />
      </footer>
    </div>
  );
}
