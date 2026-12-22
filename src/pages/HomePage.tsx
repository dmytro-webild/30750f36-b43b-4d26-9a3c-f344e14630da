import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import ServicesStackCards from "@/components/sections/features/ServicesStackCards";
import ClientShareSection from "@/components/sections/features/ClientShareSection";
import DealershipTeamSection from "@/components/sections/about/DealershipTeamSection";
import MetricsArchBars from "@/components/sections/metrics/MetricsArchBars";
import FaqBlurAccordion from "@/components/sections/faq/FaqBlurAccordion";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero" data-scene>
        <ScreenWellHero
          title="The commercial furniture workflow platform: one record from first request to closeout, so your team can win more work without hiring"
          primaryButton={{
            text: "Explore Dealership Tools",
            href: "#services"
          }}
          secondaryButton={{
            text: "Book Platform Demo",
            href: "#contact-arch-window"
          }}
          screens={[
            "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp",
            "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
            "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/743e34b2-441b-436a-a188-006db1a1a83d.webp",
            "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/95521fb4-0961-4c61-a813-7b7b45ec560a.webp",
            "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/2d51e2c7-0173-4e99-bd2f-02ecd5fa68e8.webp",
            "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/06b19074-21bb-4e7a-8fad-ff7e7a9e3d11.webp",
            "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/c809ca6b-ec72-494b-9568-d827d48807c8.webp"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutBlurStatementVideo" data-webild-section-id="AboutBlurStatementVideo-1" data-section="about">
        <AboutBlurStatementVideo
          title="WHY BUILD IT, WHEN YOU CAN BUY IT"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/0b691fa6-16dd-45c2-a52a-8e22e5e6bd29.webp"
          imageAlt="Contract Furniture Dealership Workflow Platform Interface"
          curveLabel="THE PROBLEM"
          playLabel="Play overview"
          pauseLabel="Pause overview"
        />
      </div>

      <div id="services" data-webild-section="ServicesStackCards" data-webild-section-id="ServicesStackCards-1" data-section="services" data-scene>
        <ServicesStackCards
          title="Dealership Platform Tools"
          cta={{
            text: "Book Platform Demo",
            href: "#contact-arch-window"
          }}
          items={[
            {
              title: "RFP Intake",
              description: "Automate bid intake, document parsing, furniture spec line items, and client requirements directly into active dealership project workflows.",
              tags: [
                "RFP Automation",
                "Bid Processing",
                "Spec Ingestion"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9964e104-5a8c-4f0e-a52c-3babdb5383ac.webp?_wi=2",
              imageAlt: "RFP Intake Tool Interface"
            },
            {
              title: "Concept Canvas",
              description: "Collaborate on early-stage commercial space planning, furniture layout options, and visual client proposals on a shared canvas.",
              tags: [
                "Space Planning",
                "Layout Concepts",
                "Visual Proposals"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp?_wi=2",
              imageAlt: "Concept Canvas Interface"
            },
            {
              title: "Moodboard",
              description: "Curate finish palettes, textile options, wood veneers, laminate selections, and manufacturer product finishes into visual boards.",
              tags: [
                "Material Palettes",
                "Textiles & Veneers",
                "Visual Styling"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp?_wi=2",
              imageAlt: "Moodboard Interface"
            },
            {
              title: "Render Canvas",
              description: "Generate high-fidelity 3D spatial visual renderings and real-time furniture model placements to showcase designs before ordering.",
              tags: [
                "3D Rendering",
                "Spatial Layout",
                "3D Product Specs"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp?_wi=2",
              imageAlt: "Render Canvas Interface",
              beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
              afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
              beforeLabel: "2D Floorplan Concept",
              afterLabel: "3D Render Canvas"
            },
            {
              title: "Schedule",
              description: "Manage line-item specification schedules, manufacturer order lead times, vendor ship dates, and project milestones in real time—maintaining one record from first request to closeout.",
              tags: [
                "Spec Scheduling",
                "Order Lead Times",
                "Project Milestones"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/743e34b2-441b-436a-a188-006db1a1a83d.webp?_wi=2",
              imageAlt: "Furniture Specification Schedule Tool Interface"
            }
          ]}
        />
      </div>

      <div id="client-collaboration" data-webild-section="ClientShareSection" data-webild-section-id="ClientShareSection-1" data-section="client-collaboration">
        <ClientShareSection
          title="Shareable with your client from start to finish for direct feedback"
          subtitle="Give your clients full visibility into their project. Share live layout concepts, moodboards, 3D renderings, and schedules for seamless real-time collaboration."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/95521fb4-0961-4c61-a813-7b7b45ec560a.webp"
          imageAlt="Contract Furniture Dealership Client Sharing Interface"
        />
      </div>

      <div id="team" data-webild-section="DealershipTeamSection" data-webild-section-id="DealershipTeamSection-1" data-section="team">
        <DealershipTeamSection
          title="Built by people who do the work"
          subtitle="Designed and built by commercial furniture dealership veterans who understand every RFP, spec sheet, layout iteration, and vendor quote."
        />
      </div>

      <div id="metrics-arch-bars" data-webild-section="MetricsArchBars" data-webild-section-id="MetricsArchBars-1" data-section="metrics-arch-bars">
        <MetricsArchBars
          title="Proven Results for Furniture Dealerships"
          label="Platform Performance"
          items={[
            {
              value: 75,
              suffix: "%",
              label: "Faster RFP parsing & proposal turnaround"
            },
            {
              value: 5,
              suffix: " Tools",
              label: "Core workflow modules integrated in one record"
            },
            {
              value: 1,
              suffix: " Record",
              label: "Unified platform from first request to closeout"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqBlurAccordion" data-webild-section-id="FaqBlurAccordion-1" data-section="faq">
        <FaqBlurAccordion
          title="Dealership Platform FAQ"
          description="Everything you need to know about our contract furniture dealership tools and workflow features."
          items={[
            {
              title: "What is D3 Studio for contract furniture dealerships?",
              description: "D3 Studio is a specialized workflow platform designed specifically for contract furniture dealers to manage client projects from RFP intake through concept, rendering, moodboards, and project schedules."
            },
            {
              title: "How does the RFP Intake tool simplify bidding?",
              description: "RFP Intake automatically ingests client bid requirements, furniture line items, and room specifications into organized project templates ready for design and budgeting."
            },
            {
              title: "What capabilities does the Concept Canvas provide?",
              description: "The Concept Canvas enables sales representatives and designers to sketch commercial space layouts, test furniture arrangements, and create preliminary client proposals collaboratively."
            },
            {
              title: "How does the Moodboard tool help present finishes?",
              description: "The Moodboard tool allows teams to pair manufacturer furniture options with material finish palettes, wood veneers, and laminate selections for polished client presentations."
            },
            {
              title: "What is the function of the Render Canvas?",
              description: "Render Canvas provides interactive 3D spatial rendering and layout visualization tools, letting clients see specified furniture products in high-definition 3D before placing orders."
            },
            {
              title: "How does the Schedule tool manage project timelines?",
              description: "The Schedule tool organizes furniture line items, lead times, ship dates, and project milestones so dealership operations stay on time and on budget."
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Streamline Your Furniture Dealership Workflow Today"
          description="Book a personalized demo to see how RFP intake, concept canvas, moodboard, render canvas, and scheduling tools can accelerate your dealership projects."
          projectTypes={[
            "Platform Demo",
            "RFP Intake & Specs",
            "Concept & Render Canvas",
            "Schedule & Project Milestones"
          ]}
          submitText="Request Dealership Demo"
          successTitle="Demo Request Received"
          successDescription="Thank you for reaching out to D3 Studio. Our dealership software team will contact you promptly to schedule your platform walk-through."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          fields={{
            name: "Full Name",
            email: "Work Email",
            projectType: "Tool of Interest",
            message: "Dealership & Project Requirements"
          }}
        />
      </div>
    </>
  );
}
