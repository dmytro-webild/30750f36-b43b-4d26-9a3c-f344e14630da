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
        label="D3 Studio AI, Platform Software"
      />

      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero" data-scene>
        <ScreenWellHero
          title="AI-Powered Documentation & Strategic Analytics Platform"
          primaryButton={{
            text: "Explore Platform",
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
          title="D3 Studio AI® — AUTOMATING COMPLEX DOCUMENTATION & TECHNICAL COMPLIANCE"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/0b691fa6-16dd-45c2-a52a-8e22e5e6bd29.webp"
          imageAlt="D3 Studio AI Platform Interface"
          curveText="AI analytics & software automation for high-stakes projects"
          curveLabel="About The Platform"
          playLabel="Play overview"
          pauseLabel="Pause overview"
        />
      </div>

      <div id="services" data-webild-section="ServicesStackCards" data-webild-section-id="ServicesStackCards-1" data-section="services" data-scene>
        <ServicesStackCards
          title="Software Solutions Suite"
          cta={{
            text: "Request Platform Demo",
            href: "#contact-arch-window"
          }}
          items={[
            {
              title: "Automated Documentation Analysis",
              description: "Ingest long-form specifications, contract terms, and proposals to automatically parse requirements, extract risks, and build compliance frameworks.",
              tags: [
                "AI Parser",
                "Specs & Bids",
                "Automated Extraction"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9964e104-5a8c-4f0e-a52c-3babdb5383ac.webp",
              imageAlt: "Automated Documentation Analysis Platform Interface"
            },
            {
              title: "Strategic Decision Dashboards",
              description: "Real-time executive summaries and analytical oversight tailored for high-stakes enterprise and public sector project teams.",
              tags: [
                "Analytics",
                "Executive Oversight",
                "GovTech"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
              imageAlt: "Strategic Decision Dashboard Interface"
            },
            {
              title: "Compliance & Matrix Automation",
              description: "Transform unstructured operational manuals and proposal requirements into structured, searchable compliance matrices in seconds.",
              tags: [
                "Compliance Matrix",
                "Automation",
                "Risk Intelligence"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp",
              imageAlt: "Compliance Matrix Automation Interface"
            },
            {
              title: "Mission-Critical System Integration",
              description: "Seamlessly connect with your existing enterprise document repositories, legacy data stores, and secure SaaS workflows.",
              tags: [
                "API Integration",
                "Enterprise Security",
                "Data Pipelines"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
              imageAlt: "Mission-Critical System Integration Interface"
            }
          ]}
        />
      </div>

      <div id="metrics-arch-bars" data-webild-section="MetricsArchBars" data-webild-section-id="MetricsArchBars-1" data-section="metrics-arch-bars">
        <MetricsArchBars
          title="Platform Impact by the Numbers"
          label="Performance Metrics"
          items={[
            {
              value: 90,
              suffix: "%",
              label: "Faster documentation analysis & review"
            },
            {
              value: 250,
              suffix: "+",
              label: "Complex projects & proposals analyzed"
            },
            {
              value: 100,
              suffix: "%",
              label: "Automated compliance tracking & accuracy"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqBlurAccordion" data-webild-section-id="FaqBlurAccordion-1" data-section="faq">
        <FaqBlurAccordion
          title="Platform FAQ"
          description="Everything you need to know about our software solutions and automated documentation platform. Have more questions? Reach out to mschmeltzer@d3studioai.com."
          items={[
            {
              title: "What does the D3 Studio AI platform do?",
              description: "D3 Studio AI is a software platform that automates complex documentation analysis, transforms technical specifications into structured compliance matrices, and generates real-time strategic insights for enterprise and public sector projects."
            },
            {
              title: "How does the platform analyze project documentation?",
              description: "Our proprietary AI engine parses long-form contracts, RFPs, and engineering specs to extract requirements, highlight risks, and generate executive summaries in seconds."
            },
            {
              title: "Can the platform integrate with our existing workflows?",
              description: "Yes, D3 Studio AI offers secure API integrations, custom connectors, and SaaS deployments compatible with enterprise document repositories."
            },
            {
              title: "Who is the D3 Studio AI platform built for?",
              description: "It is designed for proposal teams, government contractors, program managers, and enterprise decision-makers who manage high-complexity technical documentation and compliance."
            },
            {
              title: "What security standards are enforced for enterprise data?",
              description: "The platform adheres to strict enterprise-grade encryption and security protocols, ensuring all uploaded specs and analytical outputs remain private and secure."
            },
            {
              title: "How quickly can we deploy the software?",
              description: "Our platform offers rapid onboarding with immediate access to pre-built analysis templates and customizable compliance matrix workflows."
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Ready to Accelerate Your Documentation & Bids?"
          description="Turn complex project documentation into actionable compliance matrices and strategic insights. Contact D3 Studio AI today."
          projectTypes={[
            "Platform Demo",
            "Documentation Parser",
            "Compliance Engine",
            "Enterprise Integration"
          ]}
          submitText="Request Demo"
          successTitle="Demo Request Received"
          successDescription="Thank you for contacting D3 Studio AI. Our software team will reach out promptly to schedule your demo."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          fields={{
            name: "Full Name",
            email: "Work Email",
            projectType: "Solution Required",
            message: "Platform Requirements"
          }}
        />
      </div>
    </>
  );
}
