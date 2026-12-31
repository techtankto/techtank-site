import type { Metadata } from "next";
import { ClipboardList, MessageSquare, GitPullRequest } from "lucide-react";
import { FeatureCard } from "@/components/ui/feature-card";
import { Section, SectionHeader } from "@/components/ui/section";
import { cva } from "@/utils/theme";

const styles = {
  hero: cva("gradient-hero texture-grain relative overflow-hidden"),
  heroContainer: cva("relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24"),
  heroContent: cva("max-w-3xl"),
  eyebrow: cva("mb-4 inline-block text-xs font-semibold tracking-widest text-ring uppercase"),
  title: cva("mb-6 font-display text-4xl font-semibold text-balance text-foreground md:text-5xl lg:text-6xl"),
  lead: cva("text-xl leading-relaxed text-muted-foreground"),
  sectionHeader: cva("mb-12"),
  grid: cva("grid gap-8 lg:grid-cols-3"),
};

export const metadata: Metadata = {
  title: "Digital Team",
  description: "How the TechTank digital team owns, plans, discusses, and delivers the community's digital products.",
  alternates: { canonical: "/get-involved/digital" },
};

const workflowSteps = [
  {
    icon: ClipboardList,
    title: "Planning",
    description: "A plan can go on a GitHub issue with the task's scope and proposed solution.",
  },
  {
    icon: MessageSquare,
    title: "Discussion",
    description:
      "If a change is going to affect other team members, volunteers, or organizers, then their opinions need to be heard.",
  },
  {
    icon: GitPullRequest,
    title: "Delivery",
    items: [
      "Each PR requires an approval from another digital team member, unless it is an emergency.",
      "Approved PRs can be merged and deployed by anyone, including the author.",
    ],
  },
];

export default function DigitalTeamPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero()}>
        <div className={styles.heroContainer()}>
          <div className={styles.heroContent()}>
            <span className={styles.eyebrow()}>Digital Team</span>
            <h1 className={styles.title()}>What the Digital Team Does</h1>
            <p className={styles.lead()}>
              The TechTank digital team owns and maintains the community&apos;s digital products, including its website.
              It is a team of trusted volunteers.
            </p>
          </div>
        </div>
      </section>

      {/* How the Digital Team Works */}
      <Section>
        <SectionHeader
          title="How the Digital Team Works"
          description="Each member of the digital team has autonomy to plan engineering tasks, start discussions with stakeholders, and deliver the result."
          className={styles.sectionHeader()}
        />
        <div className={styles.grid()}>
          {workflowSteps.map((step) => (
            <FeatureCard
              key={step.title}
              icon={step.icon}
              title={step.title}
              description={step.description}
              items={step.items}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
