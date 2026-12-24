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
              name: "Team",
              href: "#services"
            },
            {
              name: "Platform Tools",
              href: "#dealership-platform-tools"
            },
            {
              name: "Client Sharing",
              href: "#client-collaboration"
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
          message="The commercial furniture workflow platform: one record from first request to closeout, so your team can win more work without hiring."
          messageMuted="Empower sales, design, and operations teams with one record from RFP intake through concept canvas, moodboard, render canvas, and project scheduling."
          email="melissa@d3studioai.com"
          newsletterTitle="Stay updated with dealership workflow releases"
          newsletterDescription="Monthly updates on contract furniture software features, RFP automation, and 3D rendering canvas tools."
          submitText="Subscribe"
          links={[
            {
              text: "About",
              href: "#about"
            },
            {
              text: "Platform Tools",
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
          emailPlaceholder="Your Work Email"
          successText="Thank you for subscribing to D3 Studio AI dealership platform updates."
          sendingText="Sending..."
          errorText="Submission failed. Please try again."
        />
      </footer>
    </div>
  );
}
