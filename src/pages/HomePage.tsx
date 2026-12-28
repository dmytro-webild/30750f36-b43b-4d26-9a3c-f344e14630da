import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import ServicesStackCards from "@/components/sections/features/ServicesStackCards";
import DealershipPlatformToolsSection from "@/components/sections/features/DealershipPlatformToolsSection";
import ClientShareSection from "@/components/sections/features/ClientShareSection";
import FaqBlurAccordion from "@/components/sections/faq/FaqBlurAccordion";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero" data-scene>
        <ScreenWellHero
          label="[ COMMERCIAL FURNITURE WORKFLOW PLATFORM ]"
          title="The commercial furniture workflow platform: one record from first request to closeout, so your team can win more work without hiring"
          primaryButton={{
            text: "Explore Dealership Tools",
            href: "#dealership-platform-tools"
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
          title="THE PROBLEM"
          curveLabel="[ PROBLEM & METHODOLOGY ]"
        />
      </div>

      <div id="services" data-webild-section="ServicesStackCards" data-webild-section-id="ServicesStackCards-1" data-section="services">
        <ServicesStackCards
          title="Dealership Platform Tools"
        />
      </div>

      <div id="dealership-platform-tools" data-webild-section="DealershipPlatformToolsSection" data-webild-section-id="DealershipPlatformToolsSection-1" data-section="dealership-platform-tools">
        <DealershipPlatformToolsSection />
      </div>

      <div id="client-collaboration" data-webild-section="ClientShareSection" data-webild-section-id="ClientShareSection-1" data-section="client-collaboration">
        <ClientShareSection
          title="Shareable with your client from start to finish for direct feedback"
          subtitle="Give your clients full visibility into their project. Share live layout concepts, moodboards, 3D renderings, and schedules for seamless real-time collaboration."
        />
      </div>

      <div id="faq" data-webild-section="FaqBlurAccordion" data-webild-section-id="FaqBlurAccordion-1" data-section="faq">
        <FaqBlurAccordion
          title="Dealership Platform FAQ"
          description="Everything you need to know about our contract furniture dealership tools and workflow features."
          items={[
            {
              category: "ABOUT THE PLATFORM",
              title: "What is D3 Studio AI?",
              description: "D3 Studio AI is a design and project platform built for commercial furniture dealers and manufacturers. It takes a project from the first concept to photorealistic renderings, moodboards, product schedules and client approval, all in one place."
            },
            {
              category: "ABOUT THE PLATFORM",
              title: "Who is it for?",
              description: "Designers, project managers, sales teams and anyone who helps win and deliver furniture projects. It was shaped by a co-founder with more than 30 years in commercial furniture, so it follows the way dealers really work."
            },
            {
              category: "ABOUT THE PLATFORM",
              title: "How is it different from a general AI image tool?",
              description: "General tools make a picture. D3 Studio AI works on a project. You can swap a chair, change a finish or remove an item in a rendering, then carry the work into your moodboard, schedule and client presentation."
            },
            {
              category: "ABOUT THE PLATFORM",
              title: "Will it replace our designers?",
              description: "No. It takes on the slow, repetitive work so your designers can explore more ideas and spend more time with clients. Your team makes every design decision."
            },
            {
              category: "RENDERINGS AND DESIGN",
              title: "What do I need to create a rendering?",
              description: "A description, a reference image, an existing rendering or an export from your design software. Choose a format, create your image and refine it from there."
            },
            {
              category: "RENDERINGS AND DESIGN",
              title: "Can I change one thing without starting over?",
              description: "Yes. You can swap furniture, change materials and finishes, erase items or change the view. Every version is saved, so you can go back or take the design in a new direction."
            },
            {
              category: "RENDERINGS AND DESIGN",
              title: "Can our team reuse its best work?",
              description: "Yes. Star your strongest renderings and anyone in your company can use them as inspiration or as a starting point for the next project."
            },
            {
              category: "PROJECTS AND CLIENTS",
              title: "Can it help with RFPs?",
              description: "Yes. Upload the RFP and D3 Studio AI pulls out key details for your team to review before starting the project. We always recommend a human check before you respond to a bid."
            },
            {
              category: "PROJECTS AND CLIENTS",
              title: "How does it handle product schedules and budgets?",
              description: "Products, quantities, finishes and pricing live in one project schedule. You can also import and export SIF files, so your work can move between D3 Studio AI and the other tools you use."
            },
            {
              category: "PROJECTS AND CLIENTS",
              title: "How do clients review and approve our work?",
              description: "Send your client a private link. They can view the work, leave comments, and approve items or request changes. They don’t need an account."
            },
            {
              category: "SECURITY AND PRIVACY",
              title: "Who owns what we upload and create?",
              description: "You do. Your files, projects and designs belong to your company."
            },
            {
              category: "SECURITY AND PRIVACY",
              title: "Is our data used to train AI?",
              description: "No. We don’t use your data to train AI models, and the AI services we use are not permitted to train on it either."
            },
            {
              category: "SECURITY AND PRIVACY",
              title: "How is our data protected?",
              description: "Your data is encrypted in transit and at rest, and it’s hosted in the United States. Each company’s data is kept separate within the database, and we test that separation regularly. We’re happy to work through your IT team’s security review."
            },
            {
              category: "GETTING STARTED",
              title: "Do we need to install anything, and is training included?",
              description: "There’s nothing to install. D3 Studio AI runs in your web browser. We set up your team’s accounts and walk everyone through the platform on real work."
            },
            {
              category: "GETTING STARTED",
              title: "How do we try it, and what does it cost?",
              description: "Start with a demo. We’ll show you the platform and talk through a trial for your team. Pricing depends on the size of your team and the tools you need. Book a demo and we’ll put together the right plan."
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Streamline Your Furniture Dealership Workflow Today"
          description="Book a personalized demo to see how RFP intake, concept canvas, moodboard, render canvas, and scheduling tools can accelerate your dealership projects."
          projectTypes={[]}
          submitText="Request Dealership Demo"
          successTitle="Demo Request Received"
          successDescription="Thank you for reaching out to D3 Studio AI. Our dealership software team will contact you promptly to schedule your platform walk-through."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          fields={{
            name: "Full Name",
            email: "Work Email",
            message: "Dealership"
          }}
        />
      </div>
    </>
  );
}
