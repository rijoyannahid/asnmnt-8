import app1Img from "../assets/demo-app (1).webp";
import app2Img from "../assets/demo-app (2).webp";
import app3Img from "../assets/demo-app (3).webp";
import app4Img from "../assets/demo-app (4).webp";
import app5Img from "../assets/demo-app (5).webp";
import app6Img from "../assets/demo-app (6).webp";

const createSvgIcon = (bgColor, svgPath) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" rx="32" fill="${bgColor}"/>
      ${svgPath}
    </svg>`
  )}`;

const commonDescription = `This focus app takes the proven Pomodoro technique and makes it even more practical for modern lifestyles. Instead of just setting a timer, it builds a complete environment for deep work, minimizing distractions and maximizing concentration. Users can create custom work and break intervals, track how many sessions they complete each day, and review detailed statistics about their focus habits over time. The design is minimal and calming, reducing cognitive load so you can focus entirely on the task at hand. Notifications gently let you know when to pause and when to resume, helping you maintain a healthy rhythm between work and rest.

A unique feature of this app is the integration of task lists with timers. You can assign each task to a specific Pomodoro session, making your schedule more structured. The built-in analytics show not only how much time you've worked but also which tasks consumed the most energy. This allows you to reflect on your efficiency and adjust your workflow accordingly. The app also includes optional background sounds such as white noise, nature sounds, or instrumental music to create a distraction-free atmosphere.

For people who struggle with procrastination, the app provides motivational streaks and achievements. Completing multiple Pomodoro sessions unlocks milestones, giving a sense of accomplishment. This gamified approach makes focusing more engaging and less like a chore. Whether you're studying for exams, coding, writing, or handling office work, the app adapts to your routine. By combining focus tracking, task management, and motivational tools, this app ensures that you not only work harder but also smarter.`;

export const appsData = [
  {
    id: 1,
    image: app2Img,
    title: "Forest: Focus For Productivity",
    companyName: "productive.io",
    description: commonDescription,
    size: 258,
    reviews: 54000,
    ratingAvg: 4.9,
    downloads: 9000000,
    ratings: [
      { name: "1 star", count: 850 },
      { name: "2 star", count: 1650 },
      { name: "3 star", count: 2600 },
      { name: "4 star", count: 6400 },
      { name: "5 star", count: 10800 },
    ],
  },
  {
    id: 2,
    image: app3Img,
    title: "SmPlan:ToDo List With Reminder",
    companyName: "productive.io",
    description: commonDescription,
    size: 291,
    reviews: 54000,
    ratingAvg: 4.9,
    downloads: 8000000,
    ratings: [
      { name: "1 star", count: 900 },
      { name: "2 star", count: 1800 },
      { name: "3 star", count: 2750 },
      { name: "4 star", count: 6350 },
      { name: "5 star", count: 10900 },
    ],
  },
  {
    id: 3,
    image: createSvgIcon(
      "#1E293B",
      `<circle cx="100" cy="100" r="56" fill="none" stroke="#38BDF8" stroke-width="12"/>
       <path d="M100 62v38l26 16" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>`
    ),
    title: "FLIP - Focus Timer For Study",
    companyName: "rinasoft.io",
    description: commonDescription,
    size: 185,
    reviews: 42000,
    ratingAvg: 4.8,
    downloads: 7500000,
    ratings: [
      { name: "1 star", count: 700 },
      { name: "2 star", count: 1200 },
      { name: "3 star", count: 2300 },
      { name: "4 star", count: 5900 },
      { name: "5 star", count: 9800 },
    ],
  },
  {
    id: 4,
    image: app1Img,
    title: "Pomocat - Cute Pomodoro Timer",
    companyName: "meowstudio.io",
    description: commonDescription,
    size: 142,
    reviews: 31000,
    ratingAvg: 4.9,
    downloads: 6200000,
    ratings: [
      { name: "1 star", count: 400 },
      { name: "2 star", count: 800 },
      { name: "3 star", count: 1500 },
      { name: "4 star", count: 4800 },
      { name: "5 star", count: 8900 },
    ],
  },
  {
    id: 5,
    image: app6Img,
    title: "Time Planner: Schedule & Tasks",
    companyName: "oleksandr.io",
    description: commonDescription,
    size: 215,
    reviews: 68000,
    ratingAvg: 4.7,
    downloads: 12000000,
    ratings: [
      { name: "1 star", count: 1100 },
      { name: "2 star", count: 1900 },
      { name: "3 star", count: 3100 },
      { name: "4 star", count: 7200 },
      { name: "5 star", count: 11500 },
    ],
  },
  {
    id: 6,
    image: app5Img,
    title: "Morning Habits - Daily Routine",
    companyName: "calmwave.io",
    description: commonDescription,
    size: 164,
    reviews: 27000,
    ratingAvg: 4.8,
    downloads: 5400000,
    ratings: [
      { name: "1 star", count: 500 },
      { name: "2 star", count: 950 },
      { name: "3 star", count: 1800 },
      { name: "4 star", count: 4400 },
      { name: "5 star", count: 7900 },
    ],
  },
  {
    id: 7,
    image: app4Img,
    title: "Focus Plant: Pomodoro Forest",
    companyName: "shikudo.io",
    description: commonDescription,
    size: 310,
    reviews: 49000,
    ratingAvg: 4.9,
    downloads: 8800000,
    ratings: [
      { name: "1 star", count: 600 },
      { name: "2 star", count: 1100 },
      { name: "3 star", count: 2100 },
      { name: "4 star", count: 5500 },
      { name: "5 star", count: 10200 },
    ],
  },
  {
    id: 8,
    image: createSvgIcon(
      "#DC2626",
      `<circle cx="100" cy="108" r="46" fill="none" stroke="#FFFFFF" stroke-width="10"/>
       <path d="M58 58l18-14M142 58l-18-14M100 84v24l18 12" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`
    ),
    title: "Alarmy - Alarm Clock & Sleep",
    companyName: "delightroom.io",
    description: commonDescription,
    size: 275,
    reviews: 120000,
    ratingAvg: 4.8,
    downloads: 15000000,
    ratings: [
      { name: "1 star", count: 1400 },
      { name: "2 star", count: 2200 },
      { name: "3 star", count: 3500 },
      { name: "4 star", count: 8100 },
      { name: "5 star", count: 13200 },
    ],
  },
  {
    id: 9,
    image: createSvgIcon(
      "#0D9488",
      `<path d="M55 75h90M55 100h70M55 125h50" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>`
    ),
    title: "NoteFlow - Smart Markdown Notes",
    companyName: "productive.io",
    description: commonDescription,
    size: 118,
    reviews: 19500,
    ratingAvg: 4.6,
    downloads: 3200000,
    ratings: [
      { name: "1 star", count: 350 },
      { name: "2 star", count: 700 },
      { name: "3 star", count: 1400 },
      { name: "4 star", count: 3800 },
      { name: "5 star", count: 6100 },
    ],
  },
  {
    id: 10,
    image: createSvgIcon(
      "#7C3AED",
      `<rect x="52" y="52" width="40" height="40" rx="8" fill="#FFFFFF"/>
       <rect x="108" y="52" width="40" height="40" rx="8" fill="#C4B5FD"/>
       <rect x="52" y="108" width="40" height="40" rx="8" fill="#C4B5FD"/>
       <rect x="108" y="108" width="40" height="40" rx="8" fill="#FFFFFF"/>`
    ),
    title: "GridBoard: Visual Project Planner",
    companyName: "heroapps.io",
    description: commonDescription,
    size: 204,
    reviews: 33000,
    ratingAvg: 4.7,
    downloads: 4700000,
    ratings: [
      { name: "1 star", count: 480 },
      { name: "2 star", count: 820 },
      { name: "3 star", count: 1650 },
      { name: "4 star", count: 4300 },
      { name: "5 star", count: 7500 },
    ],
  },
  {
    id: 11,
    image: createSvgIcon(
      "#EA580C",
      `<path d="M60 135L90 95l25 22 30-47" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`
    ),
    title: "MetricTrack - Daily Goal Tracker",
    companyName: "productive.io",
    description: commonDescription,
    size: 135,
    reviews: 24000,
    ratingAvg: 4.8,
    downloads: 4100000,
    ratings: [
      { name: "1 star", count: 300 },
      { name: "2 star", count: 650 },
      { name: "3 star", count: 1300 },
      { name: "4 star", count: 3900 },
      { name: "5 star", count: 7200 },
    ],
  },
  {
    id: 12,
    image: createSvgIcon(
      "#0284C7",
      `<circle cx="100" cy="100" r="44" fill="none" stroke="#FFFFFF" stroke-width="10"/>
       <circle cx="100" cy="100" r="14" fill="#FFFFFF"/>`
    ),
    title: "ZenSound - Deep Work Audio",
    companyName: "calmwave.io",
    description: commonDescription,
    size: 340,
    reviews: 51000,
    ratingAvg: 4.9,
    downloads: 6800000,
    ratings: [
      { name: "1 star", count: 420 },
      { name: "2 star", count: 780 },
      { name: "3 star", count: 1600 },
      { name: "4 star", count: 5100 },
      { name: "5 star", count: 9600 },
    ],
  },
  {
    id: 13,
    image: createSvgIcon(
      "#16A34A",
      `<path d="M65 102l24 24 46-52" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`
    ),
    title: "HabitSpark: Streak Builder",
    companyName: "heroapps.io",
    description: commonDescription,
    size: 152,
    reviews: 37000,
    ratingAvg: 4.8,
    downloads: 5900000,
    ratings: [
      { name: "1 star", count: 510 },
      { name: "2 star", count: 920 },
      { name: "3 star", count: 1750 },
      { name: "4 star", count: 4700 },
      { name: "5 star", count: 8400 },
    ],
  },
  {
    id: 14,
    image: createSvgIcon(
      "#9333EA",
      `<path d="M70 60h60v80l-30-20-30 20z" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round"/>`
    ),
    title: "ReadLater: Pocket Bookmarking",
    companyName: "rinasoft.io",
    description: commonDescription,
    size: 98,
    reviews: 16000,
    ratingAvg: 4.5,
    downloads: 2500000,
    ratings: [
      { name: "1 star", count: 320 },
      { name: "2 star", count: 690 },
      { name: "3 star", count: 1450 },
      { name: "4 star", count: 3100 },
      { name: "5 star", count: 5200 },
    ],
  },
  {
    id: 15,
    image: createSvgIcon(
      "#2563EB",
      `<rect x="52" y="60" width="96" height="82" rx="12" fill="none" stroke="#FFFFFF" stroke-width="10"/>
       <path d="M52 88h96M80 48v22M120 48v22" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`
    ),
    title: "CalSync - Unified Team Calendar",
    companyName: "productive.io",
    description: commonDescription,
    size: 228,
    reviews: 44000,
    ratingAvg: 4.7,
    downloads: 7100000,
    ratings: [
      { name: "1 star", count: 610 },
      { name: "2 star", count: 1050 },
      { name: "3 star", count: 2100 },
      { name: "4 star", count: 5400 },
      { name: "5 star", count: 8800 },
    ],
  },
  {
    id: 16,
    image: createSvgIcon(
      "#DB2777",
      `<path d="M100 52v96M52 100h96" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/>`
    ),
    title: "QuickCapture - Voice To Task",
    companyName: "meowstudio.io",
    description: commonDescription,
    size: 112,
    reviews: 21000,
    ratingAvg: 4.6,
    downloads: 3600000,
    ratings: [
      { name: "1 star", count: 390 },
      { name: "2 star", count: 740 },
      { name: "3 star", count: 1520 },
      { name: "4 star", count: 3700 },
      { name: "5 star", count: 6400 },
    ],
  },
];
