import { createFileRoute } from "@tanstack/react-router";
import { Sprout } from "lucide-react";
import { ServicePage } from "@/components/ServicePage";

export const Route = createFileRoute("/urban/agriculture")({
  component: () => (
    <ServicePage
      title="Agriculture"
      subtitle="Crop advisory, weather, schemes and mandi prices."
      icon={Sprout}
      sections={[
        {
          heading: "Crop advisory",
          items: [
            { title: "Wheat sowing window", desc: "Best between Nov 5 – Nov 25 in your region." },
            { title: "Pest alert: Aphids", desc: "Spray neem extract 5ml/L." },
          ],
        },
        {
          heading: "Weather-based suggestions",
          items: [
            { title: "Light rain expected", meta: "Next 48h", desc: "Delay fertilizer application." },
            { title: "High humidity", desc: "Watch for fungal infections in tomato crop." },
          ],
        },
        {
          heading: "Govt schemes",
          items: [
            { title: "PM-Kisan Samman", meta: "₹6000/year", badge: "Active" },
            { title: "Soil Health Card", meta: "Free testing" },
          ],
        },
        {
          heading: "Mandi prices today",
          items: [
            { title: "Wheat", meta: "₹2,180/quintal" },
            { title: "Rice", meta: "₹2,050/quintal" },
            { title: "Onion", meta: "₹28/kg" },
          ],
        },
      ]}
    />
  ),
});
