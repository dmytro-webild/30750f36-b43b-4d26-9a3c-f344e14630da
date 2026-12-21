import HeroArchWordmark from "@/components/sections/hero/HeroArchWordmark";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import ServicesStackCards from "@/components/sections/features/ServicesStackCards";
import MetricsArchBars from "@/components/sections/metrics/MetricsArchBars";
import TestimonialStackPortraits from "@/components/sections/testimonial/TestimonialStackPortraits";
import FaqBlurAccordion from "@/components/sections/faq/FaqBlurAccordion";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";
import LoaderArchRise from "@/components/loaders/LoaderArchRise";

export default function HomePage() {
  return (
    <>
      <LoaderArchRise
        label="D3 Studio AI, Nashville"
      />

      <div id="hero" data-webild-section="HeroArchWordmark" data-webild-section-id="HeroArchWordmark-1" data-section="hero" data-scene>
        <HeroArchWordmark
          title="Structured AI for project governance"
          rotatingWords={[
            "governance",
            "oversight",
            "compliance"
          ]}
          rotateIn="middle"
          primaryButton={{
            text: "Explore Platform",
            href: "#services"
          }}
          secondaryButton={{
            text: "Contact Us",
            href: "#contact-arch-window"
          }}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp",
              imageAlt: ""
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
              imageAlt: "//img1.wsimg.com/isteam/ip/7fa24ae4-7e80-4df8-a8c5-5ef1a32880a1/Copy%20of%20Portfolio%20Website%20(1).png/:/rs=w:1300,h:"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/743e34b2-441b-436a-a188-006db1a1a83d.webp",
              imageAlt: "//img1.wsimg.com/isteam/ip/7fa24ae4-7e80-4df8-a8c5-5ef1a32880a1/Copy%20of%20Copy%20of%20Portfolio%20Website%20(1).png/:/"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/95521fb4-0961-4c61-a813-7b7b45ec560a.webp",
              imageAlt: "//img1.wsimg.com/isteam/ip/7fa24ae4-7e80-4df8-a8c5-5ef1a32880a1/Copy%20of%20Portfolio%20Website%20(3).png/:/rs=w:1300,h:"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/2d51e2c7-0173-4e99-bd2f-02ecd5fa68e8.webp",
              imageAlt: "//img1.wsimg.com/isteam/ip/7fa24ae4-7e80-4df8-a8c5-5ef1a32880a1/Home.png/:/rs=w:1300,h:800"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/06b19074-21bb-4e7a-8fad-ff7e7a9e3d11.webp",
              imageAlt: ""
            }
          ]}
          introDelay={1.5}
          featureImageSrc="https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/c809ca6b-ec72-494b-9568-d827d48807c8.webp"
        />
      </div>

      <div id="about" data-webild-section="AboutBlurStatementVideo" data-webild-section-id="AboutBlurStatementVideo-1" data-section="about">
        <AboutBlurStatementVideo
          title="D3 Studio AI®, BUILT BY PEOPLE WHO DO THE WORK"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/0b691fa6-16dd-45c2-a52a-8e22e5e6bd29.webp"
          imageAlt="D3 Studio AI®, BUILT BY PEOPLE WHO DO THE WORK"
          curveText="Strategic AI governance for business wins"
          curveLabel="About D3 Studio AI"
          playLabel="Play overview"
          pauseLabel="Pause overview"
        />
      </div>

      <div id="services" data-webild-section="ServicesStackCards" data-webild-section-id="ServicesStackCards-1" data-section="services" data-scene>
        <ServicesStackCards
          title="Decades of Precision"
          cta={{
            text: "Get in Touch",
            href: "#contact-arch-window"
          }}
          items={[
            {
              title: "Senior Design Consulting",
              description: "Focused on bids and product strategy to ensure business developers are first to market and win.",
              tags: [
                "Strategy",
                "Design",
                "Bids"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9964e104-5a8c-4f0e-a52c-3babdb5383ac.webp",
              imageAlt: "Senior Design Consulting"
            },
            {
              title: "Mission Critical Systems",
              description: "Delivering complex platforms for government environments with structured governance.",
              tags: [
                "GovTech",
                "Governance"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
              imageAlt: "Mission Critical Systems"
            },
            {
              title: "AI Operational Impact",
              description: "Transforming unstructured documentation into actionable risk logs and oversight reports.",
              tags: [
                "AI Analytics",
                "Risk Logs",
                "Governance"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/man-with-headphones-analyzes-online-statistics_53876-94865.jpg",
              imageAlt: "Man with headphones analyzes online statistics"
            },
            {
              title: "Governance & Oversight",
              description: "Converting complex project documentation into structured compliance frameworks and executive summaries.",
              tags: [
                "Compliance",
                "Oversight"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/working-office_1150-130.jpg",
              imageAlt: "Working at the office"
            }
          ]}
        />
      </div>

      <div id="metrics-arch-bars" data-webild-section="MetricsArchBars" data-webild-section-id="MetricsArchBars-1" data-section="metrics-arch-bars">
        <MetricsArchBars
          title="Efficiency by the Numbers"
          label="Our Impact"
          items={[
            {
              value: 36,
              label: "Years of industry experience"
            },
            {
              value: 250,
              suffix: "+",
              label: "Projects supported annually"
            },
            {
              value: 100,
              suffix: "%",
              label: "Structured risk precision"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialStackPortraits" data-webild-section-id="TestimonialStackPortraits-1" data-section="testimonial">
        <TestimonialStackPortraits
          label="Trusted Excellence"
          items={[
            {
              quote: "D3 Studio AI revolutionized our bidding process.",
              name: "Connor Patel",
              role: "BD Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-male-dressed-stylish-blue-suit-grey-background_613910-13680.jpg"
            },
            {
              quote: "The platform's risk logging is industry leading.",
              name: "Molly Walsh",
              role: "GovTech Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-young-businesswoman-standing-front-office-desk_23-2147943679.jpg"
            },
            {
              quote: "Efficient, precise, and mission-ready.",
              name: "Jordan Shaw",
              role: "CTO",
              imageSrc: "https://img.b2bpic.net/free-photo/solar-panels-manufacturing-factory-specialist-explains-production-process_482257-119833.jpg"
            },
            {
              quote: "Delivers real impact on every project.",
              name: "Abigail Bennett",
              role: "Strategy Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/blonde-young-businesswoman-checking-document-office_23-2147899869.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqBlurAccordion" data-webild-section-id="FaqBlurAccordion-1" data-section="faq">
        <FaqBlurAccordion
          title="Common Questions"
          description="Everything you need to know about our AI-driven platform. Have more questions? Reach out to mschmeltzer@d3studioai.com."
          items={[
            {
              title: "What does D3 Studio AI do?",
              description: "We transform project documentation into structured governance outputs using AI."
            },
            {
              title: "Can I integrate this with existing systems?",
              description: "Yes, our platform is designed for enterprise environments and custom SaaS integration."
            },
            {
              title: "Who is D3 Studio AI for?",
              description: "Public sector business developers and commercial organizations needing risk log oversight."
            },
            {
              title: "How does the platform handle risk log generation?",
              description: "Our AI engine analyzes project specifications, contract terms, and historical data to extract compliance flags and automate risk log creation."
            },
            {
              title: "What security standards are enforced for project data?",
              description: "D3 Studio AI adheres to enterprise-grade security protocols, ensuring all documentation and governance outputs remain protected and compliant."
            },
            {
              title: "How quickly can governance reports be generated?",
              description: "Structured oversight reports and risk logs are compiled in minutes, reducing manual review cycles and accelerating strategic decision-making."
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Ready to Get to Market First and Win?"
          description="Turn complex documentation into structured governance and risk logs. Contact D3 Studio AI in Nashville today."
          projectTypes={[
            "Governance Setup",
            "Risk Analysis",
            "Oversight Reporting",
            "Platform Integration"
          ]}
          submitText="Send Message"
          successTitle="Message Sent Successfully"
          successDescription="Thank you for contacting D3 Studio AI. We will respond promptly to your inquiry."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          fields={{
            name: "Full Name",
            email: "Work Email",
            projectType: "Service Required",
            message: "Project Details"
          }}
        />
      </div>
    </>
  );
}
