export const COMMUNITY_CARE_ROUTE = "/wellness-talks";

// Existing care URLs remain unchanged; unavailable categories have no destination.
export const COMMUNITY_CARE_SERVICES = [
  {
    id: "senior-daycare",
    titleKey: "communityCare.senior.title",
    descriptionKey: "communityCare.senior.description",
    href: "/senior-day-care",
    available: true,
  },
  {
    id: "special-needs-support",
    titleKey: "communityCare.specialNeeds.title",
    descriptionKey: "communityCare.specialNeeds.description",
    href: null,
    available: false,
  },
] as const;