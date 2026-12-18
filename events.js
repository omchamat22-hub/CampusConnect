/**
 * Curated campus events dataset for CampusConnect.
 * Covers Workshops, Technical, Cultural, and Sports categories.
 */
window.CAMPUS_EVENTS = [
  {
    id: "hack-nova-2026",
    title: "HackNova 24-Hour Campus Hackathon",
    category: "Technical",
    date: "Jan 18–19, 2027",
    time: "9:00 AM – 9:00 AM",
    venue: "Innovation & Incubation Center, Block C",
    organizer: "ACM Student Chapter",
    featured: true,
    registeredCount: 142,
    capacity: 180,
    shortDesc:
      "Build real-world AI, FinTech, or Campus Utility solutions in teams of 2–4 with mentors, midnight snacks, and ₹50,000 in prizes.",
    fullDesc:
      "HackNova is our flagship annual 24-hour product hackathon bringing together developers, designers, and problem-solvers across all departments. Teams will ideate, prototype, and pitch working software solutions to industry judges and alumni founders.",
    highlights: [
      "4 problem tracks: AI & Automation, Smart Campus, FinTech, Open Innovation",
      "1-on-1 mentorship clinics with senior engineers and alumni",
      "Free meals, energy bar, and high-speed Wi-Fi throughout the 24 hours",
      "Certificates and internship fast-tracks for top 5 teams"
    ],
    prerequisites: "Bring your own laptop and college ID. Open to all undergraduate and postgraduate students.",
    accent: "linear-gradient(135deg, #4338ca 0%, #6366f1 55%, #06b6d4 100%)",
    iconType: "code"
  },
  {
    id: "ui-ux-figma-bootcamp",
    title: "Product Design & Figma Systems Workshop",
    category: "Workshops",
    date: "Jan 22, 2027",
    time: "2:00 PM – 5:30 PM",
    venue: "Design Studio Lab 204, Academic Block A",
    organizer: "Campus Design Guild",
    featured: true,
    registeredCount: 68,
    capacity: 80,
    shortDesc:
      "Hands-on session covering auto-layout, design tokens, interactive prototyping, and portfolio-ready UI case studies.",
    fullDesc:
      "Move beyond basic wireframes in this practical 3.5-hour workshop. You will design a responsive mobile app screen from scratch, build reusable component variants, and ship an interactive clickable prototype you can showcase in internships.",
    highlights: [
      "Live walkthrough of component variants, tokens, and responsive constraints",
      "Build and test a complete 5-screen prototype during the session",
      "Starter Figma UI kit and icon library included for every attendee",
      "Portfolio & resume review Q&A during the last 30 minutes"
    ],
    prerequisites: "Free Figma account (browser or desktop app) and a laptop.",
    accent: "linear-gradient(135deg, #d97706 0%, #f59e0b 55%, #fb7185 100%)",
    iconType: "palette"
  },
  {
    id: "aurora-cultural-fest",
    title: "Aurora Night: Battle of the Bands & Dance",
    category: "Cultural",
    date: "Jan 25, 2027",
    time: "6:00 PM – 10:00 PM",
    venue: "Main Open-Air Amphitheatre",
    organizer: "Student Cultural Council",
    featured: true,
    registeredCount: 318,
    capacity: 400,
    shortDesc:
      "An electrifying evening of live college bands, contemporary group choreography, and spotlight solo performances under the stars.",
    fullDesc:
      "Aurora Night is the semester's biggest cultural showcase. Eight shortlisted college bands and ten dance crews take the amphitheatre stage for an unforgettable evening of music, lights, food stalls, and crowd-voted awards.",
    highlights: [
      "Live acoustic and rock sets by 8 campus bands",
      "Street-style & classical fusion dance face-offs",
      "Campus food street & indie art pop-up stalls from 5:30 PM",
      "Digital audience pass & live crowd voting"
    ],
    prerequisites: "Open to all students with a valid registration pass.",
    accent: "linear-gradient(135deg, #be123c 0%, #f43f5e 55%, #fb923c 100%)",
    iconType: "music"
  },
  {
    id: "inter-dept-futsal-cup",
    title: "Inter-Department Floodlight Futsal Cup",
    category: "Sports",
    date: "Jan 28, 2027",
    time: "5:00 PM – 9:30 PM",
    venue: "North Turf Arena",
    organizer: "Athletics & Sports Board",
    featured: false,
    registeredCount: 96,
    capacity: 120,
    shortDesc:
      "Fast-paced 5v5 knockout futsal tournament under floodlights. Register as a player or reserve a spectator sideline pass.",
    fullDesc:
      "Feel the rush of high-tempo 5-a-side futsal on our newly resurfaced North Turf Arena. Departments compete in 15-minute knockout rounds with certified referees, live scoreboard updates, and the Championship Trophy.",
    highlights: [
      "16-team knockout bracket with 5v5 + 2 rolling subs",
      "Golden Boot & Best Goalkeeper individual awards",
      "Hydration stations and sports physio desk on-site",
      "Live commentary and match highlights reel"
    ],
    prerequisites: "Non-marking turf shoes required for players. Spectators welcome!",
    accent: "linear-gradient(135deg, #047857 0%, #10b981 55%, #38bdf8 100%)",
    iconType: "trophy"
  },
  {
    id: "cloud-devops-sprint",
    title: "Deploy to Production: Git, Docker & Cloud Workshop",
    category: "Workshops",
    date: "Feb 02, 2027",
    time: "3:30 PM – 6:30 PM",
    venue: "Seminar Hall 1, CS Department",
    organizer: "Open Source Community",
    featured: false,
    registeredCount: 54,
    capacity: 90,
    shortDesc:
      "Learn branching workflows, containerizing full-stack apps with Docker, and automating CI/CD deployments to the cloud.",
    fullDesc:
      "Stop saying 'it works on my machine.' In this practical lab, you will take a sample web service from local source code to a containerized production deployment with automated GitHub checks and zero-downtime rollbacks.",
    highlights: [
      "Clean Git rebase, PR reviews, and conflict resolution drills",
      "Write a multi-stage Dockerfile from scratch",
      "Automated GitHub Actions CI pipeline setup",
      "Free cloud starter credits guide for student projects"
    ],
    prerequisites: "Basic terminal familiarity and a GitHub account.",
    accent: "linear-gradient(135deg, #b45309 0%, #eab308 60%, #84cc16 100%)",
    iconType: "terminal"
  },
  {
    id: "robo-maze-challenge",
    title: "RoboMaze: Autonomous Line & Maze Challenge",
    category: "Technical",
    date: "Feb 06, 2027",
    time: "10:30 AM – 4:00 PM",
    venue: "Mechatronics Arena, Engineering Block B",
    organizer: "Robotics & Mechatronics Club",
    featured: false,
    registeredCount: 44,
    capacity: 64,
    shortDesc:
      "Pit your microcontroller bot against dynamic intersections, sharp turns, and timed obstacle courses.",
    fullDesc:
      "RoboMaze challenges student engineering teams to program autonomous bots capable of mapping unknown grids and finding the shortest path on the second run. Practice tracks open at 9:30 AM for sensor calibration.",
    highlights: [
      "Two competition rounds: Line Follower & Shortest-Path Grid Solver",
      "On-site soldering & battery charging pit area",
      "Hardware starter kits available for first-year rookies",
      "Trophies and robotics component vouchers for top 3 teams"
    ],
    prerequisites: "Arduino/ESP32/Raspberry Pi bots within 25cm × 25cm footprint.",
    accent: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 55%, #8b5cf6 100%)",
    iconType: "cpu"
  },
  {
    id: "shutterbug-photo-walk",
    title: "Golden Hour Campus Photo Walk & Exhibition",
    category: "Cultural",
    date: "Feb 09, 2027",
    time: "4:30 PM – 7:00 PM",
    venue: "Clock Tower Courtyard → Botanical Lawn",
    organizer: "LensCraft Photography Society",
    featured: false,
    registeredCount: 39,
    capacity: 60,
    shortDesc:
      "Explore framing, natural lighting, and street storytelling using your phone or DSLR, followed by a curated campus gallery.",
    fullDesc:
      "Whether you shoot on a smartphone or a mirrorless camera, join fellow creators for a guided golden-hour walk across the campus heritage spots. Top shots from the walk will be printed and featured at the Winter Exhibition.",
    highlights: [
      "15-minute crash course on composition, exposure, and candid portraits",
      "Guided 4-stop golden hour route across campus landmarks",
      "Lightroom & Snapseed color-grading mini demo",
      "Top 10 photos exhibited in the Student Lounge"
    ],
    prerequisites: "Any smartphone camera or DSLR/mirrorless camera.",
    accent: "linear-gradient(135deg, #9d174d 0%, #ec4899 55%, #a855f7 100%)",
    iconType: "camera"
  },
  {
    id: "dawn-5k-campus-run",
    title: "Stride 5K: Sunrise Campus Run & Fitness Carnival",
    category: "Sports",
    date: "Feb 14, 2027",
    time: "6:15 AM – 9:00 AM",
    venue: "Central Stadium Track",
    organizer: "RunClub & Wellness Collective",
    featured: false,
    registeredCount: 164,
    capacity: 250,
    shortDesc:
      "A timed 5K campus loop welcoming beginners and seasoned runners, followed by healthy breakfast bowls and recovery stretches.",
    fullDesc:
      "Kick off your weekend with Stride 5K — an inclusive community run circling the tree-lined perimeter road and finishing inside the Central Stadium. Timing bibs, hydration checkpoints, and finisher badges provided for all.",
    highlights: [
      "Chip-timed 5K loop + optional 2.5K fun walk category",
      "Pre-run guided dynamic warm-up at 6:15 AM",
      "Post-run smoothie & fruit station for all finishers",
      "Finisher digital badge and podium medals"
    ],
    prerequisites: "Comfortable running shoes and water bottle. Bib pickup at 5:50 AM.",
    accent: "linear-gradient(135deg, #0f766e 0%, #14b8a6 55%, #22c55e 100%)",
    iconType: "activity"
  }
];
