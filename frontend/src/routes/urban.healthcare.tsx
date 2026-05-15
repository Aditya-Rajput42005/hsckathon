import { createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ServicePage } from "@/components/ServicePage";

export const Route = createFileRoute("/urban/healthcare")({
  component: () => (
    <ServicePage
      title="Healthcare"
      subtitle="Find hospitals, book doctors, emergency contacts."
      icon={Heart}
      sections={[
        {
          heading: "Nearby hospitals",
          items: [
            { title: "City General Hospital", meta: "1.2 km · 24/7", badge: "Open" },
            { title: "Sunrise Care Clinic", meta: "2.4 km · OPD", badge: "Open" },
            { title: "GreenLeaf Diagnostic", meta: "3.0 km · Tests" },
          ],
        },
        {
          heading: "Doctor appointments",
          items: [
            { title: "Dr. Mehta — Cardiologist", meta: "Available today 4–7pm" },
            { title: "Dr. Singh — Pediatrician", meta: "Available tomorrow" },
            { title: "Dr. Iyer — Dermatologist", meta: "Slots open" },
          ],
        },
        {
          heading: "Emergency",
          items: [
            { title: "Ambulance · 102", desc: "24x7 government ambulance." },
            { title: "Police · 100", desc: "Local emergency line." },
            { title: "Women helpline · 1091", desc: "Confidential support." },
          ],
        },
        {
          heading: "AI health tip",
          items: [
            { title: "Hydration", desc: "Aim for 2.5L water daily — air quality is high today." },
          ],
        },
      ]}
    />
  ),
});
