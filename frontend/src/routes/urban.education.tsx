import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { ServicePage } from "@/components/ServicePage";

export const Route = createFileRoute("/urban/education")({
  component: () => (
    <ServicePage
      title="Education"
      subtitle="Schools, courses, scholarships and admissions."
      icon={GraduationCap}
      sections={[
        {
          heading: "Schools & colleges",
          items: [
            { title: "Delhi Public School", meta: "K–12 · CBSE" },
            { title: "St. Xavier's College", meta: "Arts & Sciences" },
            { title: "IIT Mumbai", meta: "Engineering" },
          ],
        },
        {
          heading: "Courses & scholarships",
          items: [
            { title: "Full-stack Web Dev", meta: "12 weeks · Free" , badge: "New" },
            { title: "PM Scholarship 2025", meta: "₹50,000/year", badge: "Open" },
            { title: "AI/ML Bootcamp", meta: "8 weeks · Online" },
          ],
        },
        {
          heading: "Admission updates",
          items: [
            { title: "JEE Mains Phase 2", meta: "Apply by Aug 30" },
            { title: "NEET Counseling", meta: "Round 2 active" },
          ],
        },
      ]}
    />
  ),
});
