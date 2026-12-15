export interface LinkItem {
  label: string;
  url: string;
  sub?: string;
  category: "page" | "live" | "github" | "social" | "coding" | "cert" | "resume";
  external?: boolean;
}

export const siteLinks: LinkItem[] = [
  // Portfolio Pages
  { label: "Home — Full Stack Overview", url: "/", sub: "debajyotidutta.com/", category: "page", external: false },
  { label: "About — Skills, Education & Bio", url: "/about/", sub: "debajyotidutta.com/about/", category: "page", external: false },
  { label: "Impact — Enterprise Case Studies & Sandbox", url: "/impact/", sub: "debajyotidutta.com/impact/", category: "page", external: false },
  { label: "Projects — Live Apps & Open Source", url: "/projects/", sub: "debajyotidutta.com/projects/", category: "page", external: false },
  { label: "Experience — 5+ Years Career Timeline", url: "/experience/", sub: "debajyotidutta.com/experience/", category: "page", external: false },
  { label: "Blog — Engineering Guides & Articles", url: "/blog/", sub: "debajyotidutta.com/blog/ (Searchable Archive)", category: "page", external: false },
  { label: "RSS Feed — Engineering Blog XML", url: "/feed.xml", sub: "debajyotidutta.com/feed.xml", category: "page", external: true },
  { label: "Links — Complete Directory & Certs", url: "/links/", sub: "debajyotidutta.com/links/", category: "page", external: false },
  { label: "Contact — Email, Profiles & FAQ", url: "/contact/", sub: "debajyotidutta.com/contact/", category: "page", external: false },

  // Live Deployed Apps
  { label: "Main Portfolio", url: "https://debajyotidutta.com/", sub: "debajyotidutta.com", category: "live", external: true },
  { label: "File Sharing App", url: "https://file.debajyotidutta.com/", sub: "file.debajyotidutta.com", category: "live", external: true },
  { label: "File Sharing API", url: "https://fileudbe.debajyotidutta.com/", sub: "fileudbe.debajyotidutta.com", category: "live", external: true },
  { label: "Habit Tracker App", url: "https://ht.debajyotidutta.com/", sub: "ht.debajyotidutta.com", category: "live", external: true },
  { label: "URL Shortener App", url: "https://url.debajyotidutta.com/", sub: "url.debajyotidutta.com", category: "live", external: true },

  // Social & Direct Contact
  { label: "LinkedIn Profile", url: "https://www.linkedin.com/in/debajyoti-dutta/", sub: "linkedin.com/in/debajyoti-dutta", category: "social", external: true },
  { label: "GitHub Profile", url: "https://github.com/Debajyoti1", sub: "github.com/Debajyoti1", category: "social", external: true },
  { label: "Stack Overflow Profile", url: "https://stackoverflow.com/users/13708034/debajyoti-dutta", sub: "stackoverflow.com/users/13708034", category: "social", external: true },
  { label: "Gravatar Profile", url: "https://gravatar.com/debajyotidon", sub: "gravatar.com/debajyotidon", category: "social", external: true },
  { label: "Facebook Profile", url: "https://www.facebook.com/debajyoti.dutta.1/", sub: "facebook.com/debajyoti.dutta.1", category: "social", external: true },
  { label: "Email Me", url: "mailto:debajyotidutta.50@gmail.com", sub: "debajyotidutta.50@gmail.com", category: "social", external: false },
  { label: "Call / WhatsApp", url: "tel:+918617603395", sub: "+91 8617603395", category: "social", external: false },

  // Resume
  { label: "Resume — Debajyoti Dutta (MERN / React / Node)", url: "/docs/DebajyotiDutta_MERN_React_Node.pdf", sub: "Official PDF Resume", category: "resume", external: true },

  // Coding & DSA Profiles
  { label: "LeetCode (500+ Problems)", url: "https://leetcode.com/u/debajyoti1/", sub: "leetcode.com/u/debajyoti1", category: "coding", external: true },
  { label: "HackerRank (5★ Python & Java)", url: "https://www.hackerrank.com/profile/debajyotidutta_2", sub: "hackerrank.com/debajyotidutta_2", category: "coding", external: true },
  { label: "CodeChef (3★ · 1630 Rating)", url: "https://www.codechef.com/users/debajyotidutta", sub: "codechef.com/users/debajyotidutta", category: "coding", external: true },
  { label: "GeeksforGeeks Profile", url: "https://www.geeksforgeeks.org/profile/debajyotidutta", sub: "geeksforgeeks.org/profile/debajyotidutta", category: "coding", external: true },

  // Certifications
  { label: "Microsoft AZ-400 (DevOps Expert)", url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/11BF394A62E6AF17?sharingId=D15F131B26E97A56", sub: "Official MS Learn Credential", category: "cert", external: true },
  { label: "Microsoft AZ-204 (Azure Developer)", url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/A09C85D5DABF928B?sharingId=D15F131B26E97A56", sub: "Official MS Learn Credential", category: "cert", external: true },
  { label: "Microsoft AZ-900 (Azure Fundamentals)", url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/89FF0026CFC489D6?sharingId=D15F131B26E97A56", sub: "Official MS Learn Credential", category: "cert", external: true },
  { label: "CodingNinjas MERN Stack Cert", url: "https://drive.google.com/file/d/1WTVjZyQ30_dD9GQEYRhHnsQ2WU6_jUjd/view?usp=sharing", sub: "Full Stack MERN Verification", category: "cert", external: true },
  { label: "NPTEL Python DSA Certificate", url: "https://drive.google.com/file/d/1ITh8BJD8or9ZOTrwPhQqSk8MP25dMlz4/view?usp=drive_link", sub: "Data Structures & Algorithms", category: "cert", external: true },
  { label: "Coursera Web Dev Certificate", url: "https://www.coursera.org/account/accomplishments/verify/U4DJ9NPMS384", sub: "HTML, CSS & JavaScript", category: "cert", external: true },
  { label: "GFG DSA Workshop Certificate", url: "https://media.geeksforgeeks.org/courses/certificates/d26a39df49760f713ab91e479e7ee2fb.pdf", sub: "GeeksforGeeks PDF", category: "cert", external: true },
  { label: "NPTEL & All Certificates Folder", url: "https://drive.google.com/drive/folders/1rGIapVnfa49lyv7G8LosbCCY-euaQ9wE?usp=sharing", sub: "Google Drive Archive", category: "cert", external: true },

  // GitHub Repositories
  { label: "repo: file-ud-fe", url: "https://github.com/Debajyoti1/file-ud-fe", sub: "File Sharing React Frontend", category: "github", external: true },
  { label: "repo: file-ud-be", url: "https://github.com/Debajyoti1/file-ud-be", sub: "File Sharing Node/Express Backend", category: "github", external: true },
  { label: "repo: Habit-Tracker", url: "https://github.com/Debajyoti1/Habit-Tracker", sub: "Express + EJS + MongoDB", category: "github", external: true },
  { label: "repo: react-habit-tracker", url: "https://github.com/Debajyoti1/react-habit-tracker", sub: "React Habit Tracker", category: "github", external: true },
  { label: "repo: URLShortner", url: "https://github.com/Debajyoti1/URLShortner", sub: "Python Flask URL Shortener", category: "github", external: true },
  { label: "repo: PortScanner-Rust", url: "https://github.com/Debajyoti1/PortScanner-Rust", sub: "Multi-threaded Rust Port Scanner", category: "github", external: true },
  { label: "repo: resume-ai-platform", url: "https://github.com/Debajyoti1/resume-ai-platform", sub: "AI Resume Platform Meta Repo", category: "github", external: true },
  { label: "repo: resume-ai-api", url: "https://github.com/Debajyoti1/resume-ai-api", sub: "Resume AI Backend API", category: "github", external: true },
  { label: "repo: resume-ai-frontend", url: "https://github.com/Debajyoti1/resume-ai-frontend", sub: "Resume AI Frontend", category: "github", external: true },
  { label: "repo: resume-ai-worker", url: "https://github.com/Debajyoti1/resume-ai-worker", sub: "Resume AI Background Worker", category: "github", external: true },
  { label: "repo: team_task_tracker_be", url: "https://github.com/Debajyoti1/team_task_tracker_be", sub: "Team Task Tracker Backend", category: "github", external: true },
  { label: "repo: actix-rust-performance", url: "https://github.com/Debajyoti1/actix-rust-performance", sub: "Rust Actix Docker Benchmark", category: "github", external: true },
  { label: "repo: fastify-node-performance", url: "https://github.com/Debajyoti1/fastify-node-performance", sub: "Fastify Node Docker Benchmark", category: "github", external: true },
  { label: "repo: fastapi-python-performance", url: "https://github.com/Debajyoti1/fastapi-python-performance", sub: "FastAPI Python Docker Benchmark", category: "github", external: true },
  { label: "repo: express-node-performance", url: "https://github.com/Debajyoti1/express-node-performance", sub: "Express Node Docker Benchmark", category: "github", external: true },
  { label: "repo: Polling-System-API", url: "https://github.com/Debajyoti1/Polling-System-API", sub: "Node.js + MongoDB Polling API", category: "github", external: true },
  { label: "repo: NodeJS-Auth-Starter", url: "https://github.com/Debajyoti1/NodeJS-Auth-Starter", sub: "Reusable Node.js Auth Boilerplate", category: "github", external: true },
  { label: "repo: SocialApp", url: "https://github.com/Debajyoti1/SocialApp", sub: "Express MVC + MongoDB Social App", category: "github", external: true },
  { label: "repo: marketplacefe", url: "https://github.com/Debajyoti1/marketplacefe", sub: "Marketplace React Frontend", category: "github", external: true },
  { label: "repo: MarketPlaceBE", url: "https://github.com/Debajyoti1/MarketPlaceBE", sub: "Marketplace Backend Service", category: "github", external: true },
  { label: "repo: TheMealApp", url: "https://github.com/Debajyoti1/TheMealApp", sub: "JavaScript + TheMealDB API App", category: "github", external: true },
  { label: "repo: debajyoti_dutta_portfolio_next", url: "https://github.com/Debajyoti1/debajyoti_dutta_portfolio_next", sub: "This Next.js Portfolio Source", category: "github", external: true },
];

export const siteContact = {
  address: "Bangalore, Karnataka, India",
  availabilityNote: "Open to remote, hybrid & Bangalore roles worldwide",
  email: "debajyotidutta.50@gmail.com",
  phone: "+91 8617603395",
  socials: {
    github: "https://github.com/Debajyoti1",
    linkedin: "https://www.linkedin.com/in/debajyoti-dutta/",
    facebook: "https://www.facebook.com/debajyoti.dutta.1/",
    leetcode: "https://leetcode.com/u/debajyoti1/",
    hackerrank: "https://www.hackerrank.com/profile/debajyotidutta_2",
    codechef: "https://www.codechef.com/users/debajyotidutta",
    geeksforgeeks: "https://www.geeksforgeeks.org/profile/debajyotidutta",
  },
};
