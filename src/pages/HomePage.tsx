import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import ServicesStackCards from "@/components/sections/features/ServicesStackCards";
import MetricsArchBars from "@/components/sections/metrics/MetricsArchBars";
import FaqBlurAccordion from "@/components/sections/faq/FaqBlurAccordion";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";
import LoaderArchRise from "@/components/loaders/LoaderArchRise";

export default function HomePage() {
  return (
    <>
      <LoaderArchRise
        label="D3 Studio, Design Platform Software"
      />

      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero" data-scene>
        <ScreenWellHero
          title="Next-Generation Visual Design Platform & Canvas Studio"
          primaryButton={{
            text: "Explore Design Platform",
            href: "#services"
          }}
          secondaryButton={{
            text: "Request Platform Demo",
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
          title="D3 Studio® — A COMPLETE DESIGN PLATFORM FOR BOLD DIGITAL EXPERIENCES AND VISUAL SYSTEMS"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/0b691fa6-16dd-45c2-a52a-8e22e5e6bd29.webp"
          imageAlt="D3 Studio Design Platform Interface"
          curveText="Interactive design platform & canvas layout tools for modern digital products"
          curveLabel="About The Platform"
          playLabel="Play overview"
          pauseLabel="Pause overview"
        />
      </div>

      <div id="services" data-webild-section="ServicesStackCards" data-webild-section-id="ServicesStackCards-1" data-section="services" data-scene>
        <ServicesStackCards
          title="Design Platform Capabilities"
          cta={{
            text: "Request Platform Demo",
            href: "#contact-arch-window"
          }}
          items={[
            {
              title: "Interactive Canvas & Visual Editor",
              description: "Design, layout, and compose complex digital interfaces with multi-layer canvas tools, live component styling, and spatial layout controls.",
              tags: [
                "Canvas Studio",
                "Visual Layout",
                "UI Composition"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9964e104-5a8c-4f0e-a52c-3babdb5383ac.webp",
              imageAlt: "Interactive Canvas & Visual Editor Platform Interface"
            },
            {
              title: "Design Systems & Token Management",
              description: "Centralize design tokens, component libraries, typography presets, and color palettes across your entire product ecosystem.",
              tags: [
                "Design Tokens",
                "Component Hub",
                "Style Systems"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
              imageAlt: "Design Systems & Token Management Interface"
            },
            {
              title: "Interactive Prototyping & Motion",
              description: "Transform wireframes into responsive interactive prototypes with smooth state transitions, micro-interactions, and live previews.",
              tags: [
                "Prototyping",
                "State Motion",
                "Interactive Flow"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp",
              imageAlt: "Interactive Prototyping & Motion Interface"
            },
            {
              title: "Design-to-Code Integration",
              description: "Export pixel-perfect design tokens, CSS theme variables, and UI component specifications directly into frontend codebases.",
              tags: [
                "Design-to-Code",
                "Token Export",
                "Developer Handoff"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
              imageAlt: "Design-to-Code Integration Interface"
            }
          ]}
        />
      </div>

      <div id="metrics-arch-bars" data-webild-section="MetricsArchBars" data-webild-section-id="MetricsArchBars-1" data-section="metrics-arch-bars">
        <MetricsArchBars
          title="Design Platform Impact by the Numbers"
          label="Performance Metrics"
          items={[
            {
              value: 90,
              suffix: "%",
              label: "Faster design-to-production workflow"
            },
            {
              value: 250,
              suffix: "+",
              label: "Enterprise design systems & canvas projects built"
            },
            {
              value: 100,
              suffix: "%",
              label: "Design token & component consistency"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqBlurAccordion" data-webild-section-id="FaqBlurAccordion-1" data-section="faq">
        <FaqBlurAccordion
          title="Design Platform FAQ"
          description="Everything you need to know about our design platform, visual canvas tools, and system integrations."
          items={[
            {
              title: "What is the D3 Studio design platform?",
              description: "D3 Studio is a comprehensive design platform that empowers teams to build visual design systems, compose interactive layouts, and scale digital products."
            },
            {
              title: "How does the platform accelerate visual design?",
              description: "Our platform combines intuitive spatial canvas tools, unified design token synchronization, and live component previews to streamline your design workflow."
            },
            {
              title: "Can the platform export design assets directly to code?",
              description: "Yes, D3 Studio seamlessly exports design tokens, CSS variables, and component specifications directly to your frontend codebases."
            },
            {
              title: "Who is the D3 Studio design platform built for?",
              description: "It is built for product designers, UI/UX engineers, creative directors, and design system leads building high-impact digital experiences."
            },
            {
              title: "Does the design platform support multi-device previewing?",
              description: "Yes, you can inspect responsive breakpoints, mobile viewports, and interactive screen states simultaneously."
            },
            {
              title: "How quickly can teams get started with D3 Studio?",
              description: "Teams can get started immediately by importing existing component libraries, design tokens, and media assets."
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Ready to Elevate Your Design Workflow?"
          description="Create, iterate, and scale high-impact digital experiences with D3 Studio design platform. Request a personalized demo."
          projectTypes={[
            "Platform Demo",
            "Design Systems",
            "Interactive Canvas",
            "Enterprise Integration"
          ]}
          submitText="Request Demo"
          successTitle="Demo Request Received"
          successDescription="Thank you for reaching out to D3 Studio. Our design platform team will contact you promptly to schedule your demo."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          fields={{
            name: "Full Name",
            email: "Work Email",
            projectType: "Design Solution",
            message: "Platform Requirements"
          }}
        />
      </div>
    </>
  );
}
