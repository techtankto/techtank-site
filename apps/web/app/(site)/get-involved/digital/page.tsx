import type { Metadata } from "next";
import { ClipboardList, MessageSquare, GitPullRequest } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Digital Team",
  description: "How the TechTank digital team owns, plans, discusses, and delivers the community's digital products.",
  alternates: { canonical: "/get-involved/digital" },
};

const workflowSteps = [
  {
    icon: ClipboardList,
    title: "Planning",
    points: ["A plan can go on a GitHub issue with the task's scope and proposed solution."],
  },
  {
    icon: MessageSquare,
    title: "Discussion",
    points: [
      "If a change is going to affect other team members, volunteers, or organizers, then their opinions need to be heard.",
    ],
  },
  {
    icon: GitPullRequest,
    title: "Delivery",
    points: [
      "Each PR requires an approval from another digital team member, unless it is an emergency.",
      "Approved PRs can be merged and deployed by anyone, including the author.",
    ],
  },
];

export default function DigitalTeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero texture-grain relative overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <span className="mb-4 inline-block text-xs font-semibold tracking-widest text-ring uppercase">
              Digital Team
            </span>
            <h1 className="mb-6 font-display text-4xl font-semibold text-balance text-foreground md:text-5xl lg:text-6xl">
              What the Digital Team Does
            </h1>
            <p className="text-xl leading-relaxed text-muted-foreground">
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
          className="mb-12"
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {workflowSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="rounded-2xl border border-border bg-card p-6 lg:p-8">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-ring/10 text-ring">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="mb-3 font-display text-xl font-semibold text-foreground">{step.title}</h3>
                <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
