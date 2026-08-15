export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&h=600&q=80`;

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Sanjeev Kumar",
    role: "Owner & Lead Technician",
    bio:
      "With over 15 years in automotive repair, Sanjeev founded Namsot Auto Repairs with a commitment to honest service and quality workmanship. He specializes in engine diagnostics and complex drivability issues.",
    imageUrl: unsplash("photo-1560250097-0b93528c311a"),
    imageAlt: "Sanjeev Kumar, Owner and Lead Technician",
  },
  {
    id: "2",
    name: "Marcus Chen",
    role: "Senior Automotive Technician",
    bio:
      "Marcus brings certified expertise in brake systems, suspension, and alignment. His attention to detail ensures every vehicle leaves the shop performing at its best.",
    imageUrl: unsplash("photo-1472099645785-5658abf4ff4e"),
    imageAlt: "Marcus Chen, Senior Automotive Technician",
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    role: "Diagnostic Specialist",
    bio:
      "Elena specializes in computer diagnostics and electrical systems. She excels at tracing complex issues and explaining technical problems in plain language for customers.",
    imageUrl: unsplash("photo-1580489944761-15a19d654956"),
    imageAlt: "Elena Rodriguez, Diagnostic Specialist",
  },
  {
    id: "4",
    name: "James O'Brien",
    role: "Maintenance Technician",
    bio:
      "James handles oil changes, tire services, and preventive maintenance with efficiency and care. He ensures routine services are never rushed and every vehicle gets a thorough inspection.",
    imageUrl: unsplash("photo-1507003211169-0a1dd7228f2d"),
    imageAlt: "James O'Brien, Maintenance Technician",
  },
];

export function getAllTeamMembers(): TeamMember[] {
  return teamMembers;
}
