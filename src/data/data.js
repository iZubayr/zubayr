export const data = {
  personName: "Zubayr",
  job: "Full-Stack Developer",
  linkG: "https://github.com/iZubayr",
  linkT: "https://t.me/zubayrdev",
  linkL: "https://www.linkedin.com/in/izubayr/",
  projects: [
    {
      id: 1,
      src: "https://github.com/iZubayr/lms.git",
      title: "LMS backend (in development)",
      years: "December 2026",
      context:
        "A learning management system backend built with Express and PostgreSQL. It organizes courses into sections and lessons. Teachers can add lessons only to sections in courses they own.",
      stacks: [
        "Express.js",
        "PostgreSQL"
      ],
    },
    {
      id: 2,
      src: "https://t.me/hubm_bot",
      title: "MediaHub",
      years: "August 2026",
      context:
        "Built a Telegram bot that downloads public Instagram reels, videos, images and carousels. Implemented queued processing, rate limits, webhook handling, admin controls and direct streaming to Telegram without storing media files on disk.",
      stacks: [
        "Python",
        "Telegram Bot API",
        "yt-dlp",
        "Supabase/PostgreSQL",
        "Docker",
      ],
    },
    {
      id: 4,
      src: "https://dodacademy-nine.vercel.app/",
      title: "Dod Academy",
      years: "October 2026",
      context:
        "An Arabic learning platform for Uzbek speakers. It combines guided lessons, audio examples, and quizzes, and lets learners resume from where they left off.",
      stacks: ["Next.js", "TypeScript", "Supabase"],
    },
    {
      id: 3,
      src: "https://wedding-invitez.netlify.app/",
      title: "Wedding Invite",
      years: "April 2026",
      context:
        "Developed a responsive wedding invitation website with bilingual content, countdown, RSVP and contact sections, light animations and a simple content structure for future updates.",
      stacks: [
        "Next.js",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Netlify",
      ],
    }
  ],
};
