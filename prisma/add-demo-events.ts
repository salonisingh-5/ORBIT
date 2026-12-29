import { Category, OpportunityStatus, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const CLUB_OFFICIAL_URLS: Record<string, string> = {
  "coding-club-rvce": "https://codingclubrvce.com/",
  "team-astra-robotics": "https://rvce.edu.in/innovative_teams/astra/",
  "ieee-rvce": "https://ieeebangalore.org/",
  "rvce-ecell": "https://rvce.edu.in/cultural_teams/entrepreneurship-cell/",
  "gdg-on-campus-rvce":
    "https://gdg.community.dev/gdg-on-campus-rv-college-of-engineering-bengaluru-india/",
};

interface DemoEventTemplate {
  slug: string;
  title: string;
  description: string;
  category: Category;
  deadline: string;
  startDate: string;
  endDate: string;
  location: string;
}

const DEMO_EVENTS_BY_CLUB_SLUG: Record<string, DemoEventTemplate[]> = {
  "coding-club-rvce": [
    {
      slug: "demo-coding-club-winter-algorithm-sprint-jan-2027",
      title: "Winter Algorithm Sprint",
      description:
        "Timed competitive programming contest featuring 6 algorithmic problems across graphs, dynamic programming, and greedy strategies.",
      category: Category.CODING_CONTEST,
      deadline: "2027-01-05T23:59:00+05:30",
      startDate: "2027-01-08T10:00:00+05:30",
      endDate: "2027-01-08T13:00:00+05:30",
      location: "CS Lab 1 & 2, RVCE",
    },
    {
      slug: "demo-coding-club-systems-design-workshop-jan-2027",
      title: "Systems Design & Distributed Caching Workshop",
      description:
        "Hands-on engineering workshop covering rate limiting, consistent hashing, and Redis-backed caching patterns for high-throughput services.",
      category: Category.WORKSHOP,
      deadline: "2027-01-16T23:59:00+05:30",
      startDate: "2027-01-19T14:00:00+05:30",
      endDate: "2027-01-19T17:30:00+05:30",
      location: "CSE Seminar Hall, RVCE",
    },
  ],
  "gdg-on-campus-rvce": [
    {
      slug: "demo-gdg-gemini-cloud-run-buildathon-jan-2027",
      title: "Gemini & Cloud Run Buildathon",
      description:
        "Weekend campus hackathon focused on building AI-powered student utilities deployed on Google Cloud Run with Gemini APIs.",
      category: Category.HACKATHON,
      deadline: "2027-01-07T23:59:00+05:30",
      startDate: "2027-01-10T09:00:00+05:30",
      endDate: "2027-01-11T18:00:00+05:30",
      location: "IEM Auditorium, RVCE",
    },
    {
      slug: "demo-gdg-flutter-firebase-lab-jan-2027",
      title: "Flutter & Firebase Hands-On Lab",
      description:
        "Practical mobile development workshop walking through state management, Firebase Auth, and real-time Firestore sync.",
      category: Category.WORKSHOP,
      deadline: "2027-01-20T23:59:00+05:30",
      startDate: "2027-01-23T10:00:00+05:30",
      endDate: "2027-01-23T16:00:00+05:30",
      location: "ISE Seminar Hall, RVCE",
    },
  ],
  "ieee-rvce": [
    {
      slug: "demo-ieee-cybershield-campus-ctf-jan-2027",
      title: "CyberShield Campus CTF",
      description:
        "Jeopardy-style Capture The Flag challenge covering web exploitation, reverse engineering, cryptography, and digital forensics.",
      category: Category.CTF,
      deadline: "2027-01-09T23:59:00+05:30",
      startDate: "2027-01-12T10:00:00+05:30",
      endDate: "2027-01-12T20:00:00+05:30",
      location: "ECE Block Lab 3, RVCE",
    },
    {
      slug: "demo-ieee-edge-ai-iot-workshop-jan-2027",
      title: "Edge AI & IoT Telemetry Workshop",
      description:
        "Technical workshop on deploying quantized TinyML models on microcontrollers with live MQTT telemetry dashboards.",
      category: Category.WORKSHOP,
      deadline: "2027-01-22T23:59:00+05:30",
      startDate: "2027-01-25T14:00:00+05:30",
      endDate: "2027-01-25T17:30:00+05:30",
      location: "IEEE Project Lab, RVCE",
    },
  ],
  "rvce-ecell": [
    {
      slug: "demo-ecell-campus-founder-pitch-off-jan-2027",
      title: "Campus Founder Pitch-Off",
      description:
        "Inter-department startup pitch competition where student teams present MVPs, unit economics, and go-to-market plans to alumni founders.",
      category: Category.COMPETITION,
      deadline: "2027-01-11T23:59:00+05:30",
      startDate: "2027-01-15T14:00:00+05:30",
      endDate: "2027-01-15T18:00:00+05:30",
      location: "Main Auditorium, RVCE",
    },
    {
      slug: "demo-ecell-fintech-product-hackathon-jan-2027",
      title: "24-Hour FinTech Product Hackathon",
      description:
        "Product-focused hackathon challenging teams to prototype UPI-native campus commerce, budgeting, and micro-lending workflows.",
      category: Category.HACKATHON,
      deadline: "2027-01-24T23:59:00+05:30",
      startDate: "2027-01-28T09:00:00+05:30",
      endDate: "2027-01-29T12:00:00+05:30",
      location: "Design Thinking Studio, RVCE",
    },
  ],
  "team-astra-robotics": [
    {
      slug: "demo-astra-autonomous-rover-challenge-jan-2027",
      title: "Autonomous Rover Navigation Challenge",
      description:
        "Outdoor robotics competition testing obstacle avoidance, waypoint tracking, and terrain traversal on the RVCE test track.",
      category: Category.COMPETITION,
      deadline: "2027-01-13T23:59:00+05:30",
      startDate: "2027-01-17T09:30:00+05:30",
      endDate: "2027-01-17T17:00:00+05:30",
      location: "RVCE Quadrangle Test Track",
    },
    {
      slug: "demo-astra-ros2-lidar-slam-workshop-jan-2027",
      title: "ROS 2 & Lidar SLAM Workshop",
      description:
        "Hands-on robotics session covering ROS 2 nodes, Gazebo simulation, and 2D Lidar SLAM mapping for autonomous mobile robots.",
      category: Category.WORKSHOP,
      deadline: "2027-01-26T23:59:00+05:30",
      startDate: "2027-01-30T10:00:00+05:30",
      endDate: "2027-01-30T16:30:00+05:30",
      location: "Mechanical Robotics Bay, RVCE",
    },
  ],
};

async function main() {
  const clubs = await prisma.club.findMany({
    orderBy: { name: "asc" },
  });

  if (clubs.length === 0) {
    throw new Error("No clubs found in the database.");
  }

  const creator =
    (await prisma.user.findFirst({
      where: { role: "ADMIN" },
      orderBy: { createdAt: "asc" },
    })) ?? (await prisma.user.findFirst({ orderBy: { createdAt: "asc" } }));

  if (!creator) {
    throw new Error("No user found in the database to set as createdById.");
  }

  let createdCount = 0;
  let skippedCount = 0;

  for (const club of clubs) {
    const events = DEMO_EVENTS_BY_CLUB_SLUG[club.slug] ?? [
      {
        slug: `demo-${club.slug}-workshop-jan-2027`,
        title: `${club.name} Winter Workshop`,
        description: `Hands-on technical workshop hosted by ${club.name} for RVCE students.`,
        category: Category.WORKSHOP,
        deadline: "2027-01-14T23:59:00+05:30",
        startDate: "2027-01-18T14:00:00+05:30",
        endDate: "2027-01-18T17:00:00+05:30",
        location: "RVCE Campus",
      },
      {
        slug: `demo-${club.slug}-competition-jan-2027`,
        title: `${club.name} Campus Challenge`,
        description: `Team-based campus competition organized by ${club.name}.`,
        category: Category.COMPETITION,
        deadline: "2027-01-23T23:59:00+05:30",
        startDate: "2027-01-27T10:00:00+05:30",
        endDate: "2027-01-27T17:00:00+05:30",
        location: "RVCE Campus",
      },
    ];

    for (const event of events) {
      const existing = await prisma.opportunity.findUnique({
        where: { slug: event.slug },
        select: { id: true },
      });

      if (existing) {
        skippedCount++;
        console.log(`Skipped (already exists): ${event.title}`);
        continue;
      }

      await prisma.opportunity.create({
        data: {
          title: event.title,
          slug: event.slug,
          description: event.description,
          category: event.category,
          officialUrl: CLUB_OFFICIAL_URLS[club.slug] ?? club.websiteUrl ?? "https://rvce.edu.in/",
          deadline: new Date(event.deadline),
          startDate: new Date(event.startDate),
          endDate: new Date(event.endDate),
          location: event.location,
          status: OpportunityStatus.APPROVED,
          clubId: club.id,
          createdById: creator.id,
        },
      });

      createdCount++;
      console.log(`Created: ${event.title} (${club.name})`);
    }
  }

  console.log(`\nDone. Created: ${createdCount}, Skipped: ${skippedCount}`);
}

main()
  .catch((error) => {
    console.error("Failed to add demo events:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
