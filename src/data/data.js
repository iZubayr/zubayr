export const data = {
  personName: "Zubayr",
  job: "Full stack developer",
  linkG: "https://github.com/iZubayr",
  linkT: "https://t.me/zubayr_hub",
  linkL: "https://www.linkedin.com/in/izubayr/",
  blog_link:"https://t.me/+ALDcOM611nM5Yjky",
  projects: [
    {
      id: 1,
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
      id: 2,
      src: "https://t.me/ixabarchi_bot",
      title: "Telegram Feedback Bot",
      years: "July 2026",
      context:
        "Created a feedback bot for communication between users and admins. Added support for text and media messages, an interactive admin panel, user management, broadcasts, rate limits and reminders for unanswered messages.",
      stacks: [
        "Python",
        "python-telegram-bot",
        "Supabase/PostgreSQL",
        "APScheduler",
      ],
    },
    {
      id: 3,
      src: "https://wedding-invitez.netlify.app/",
      title: "Wedding Invite",
      years: "December 2025",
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
    },
    {
      id: 4,
      src: "https://zbyr-portfolio.netlify.app/",
      title: "Personal Portfolio",
      years: "July 2023",
      context:
        "Created an early personal portfolio website to present projects and practice responsive layouts and frontend development.",
      stacks: ["HTML5", "CSS3", "JavaScript", "SCSS"],
    },
  ],
  blog: [
    {
      b_id: 1,
      b_src: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fpeaiywjd6vxh4xjk6xam.jpg",
      b_title: "Fixing my sleep schedule fixed my year",
      b_content:"I've been thinking about this article for a bit long time. I didn't want to talk about something...",
      b_stacks: ["Productivity"],
      b_date: "7 July 2026",
    },
    {
      b_id: 2,
      b_src: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fqtwa277dg0vybg5kle9t.jpg",
      b_title: "Dockerize Secure Nestjs app with Postgres & Redis",
      b_content:"I wrote about this exact topic earlier: Dockerize Nestjs app...",
      b_stacks: ["Docker", "Devops", "Next.js", "Security"],
      b_date: "12 September 2026",
    },
    {
      b_id: 3,
      b_src: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fin6tdyzzvlzlavs74hfr.jpg",
      b_title: "Deploying Nestjs app to VPS with nginx, postgres, redis",
      b_content:"Let’s deploy nestjs + postgres + redis + docker app to VPS. Everything is from scratch, hopefully...",
      b_stacks: ["VPS", "Devops", "Nginx"],
      b_date: "26 June 2026",
    },
  ],
};
