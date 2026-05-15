import { createFileRoute } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import { ServicePage } from "@/components/ServicePage";

export const Route = createFileRoute("/urban/jobs")({
  component: () => (
    <ServicePage
      title="Jobs"
      subtitle="Local jobs, remote roles & internships."
      icon={Briefcase}
      sections={[
        {
          heading: "Local jobs",
          items: [
            { title: "Retail Associate — Phoenix Mall", meta: "Full time · ₹18k/mo", badge: "Hiring" },
            { title: "Data Entry — Ola Delivery", meta: "Part time · ₹12k/mo" },
          ],
        },
        {
          heading: "Remote",
          items: [
            { title: "Frontend Engineer — Stripe", meta: "Remote · $80k+", badge: "New" },
            { title: "Content Writer — HubSpot", meta: "Remote · ₹60k/mo" },
          ],
        },
        {
          heading: "Internships",
          items: [
            { title: "Summer Intern — Razorpay", meta: "3 months · Stipend ₹40k" },
            { title: "ML Intern — IIT-B Lab", meta: "6 months · ₹25k" },
          ],
        },
      ]}
    />
  ),
});
