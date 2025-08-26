interface JobItem {
  employer: string;
  title: string;
  timeframe: string;
  responsibilities: string[];
}
interface HobbyItem {
  name: string;
  link: string | null;
  description: string;
  image: string;
}

interface SchoolItem {
   name: string;
   icon: string;
   degree: string;
   graduationYear: string;
   notes: Array<string> | null;
}

export const jobs: Array<JobItem> = [
  {
    employer: "Eureka Puzzles & Games",
    title: "Retail Associate",
    timeframe: "2025-present",
    responsibilities: [
      "Fostered a welcoming environment in-store for kids and adults with varying levels of game experience",
      "Chose and ordered puzzles to be brought into the store",
      "Maintained the store website, keeping up with ADA compliance requirements",
      "Enthusiastically lead activities at events like bar mitzvahs for large groups of children, focusing particularly on engagement and inclusion"
    ]
  },
  {
    employer: "The Book Barn",
    title: "Bookseller",
    timeframe: "2024",
    responsibilities: [
      "Provided personalized assistance to book lovers at Connecticut’s largest used bookstore at all three locations, creating a unique literary haven for customers.",
      "Managed the flow of freshly acquired books from pricing to running between multiple buildings across the property, keeping the store dynamic and well-stocked.",
      "Curated and reorganized book collections (including my own staff recommendations shelf!) to maintain an inviting, intuitive shopping experience, adapting to seasonal themes and trends."
    ]
  },
  {
    employer: "Beatley Library",
    title: "Student Worker II",
    timeframe: "2025-present",
    responsibilities: [
      "Copy-catalogued new course reserves or mis-catalogued books",
      "Fulfilled ILL (inter-library loan) loan and copy requests",
      "Assisted students with research questions in person and over live-chat"
    ]
  },
  {
    employer: "RSM US - Human Centered Design",
    title: "Full-Stack Software Engineer",
    timeframe: "2022-2024",
    responsibilities: [
      "Consulted with diverse clients to create user-friendly software solutions for industries like energy, education, and data visualization, serving 150,000+ users.",
      "Led accessibility initiative and implemented global design themes to ensure inclusive user experiences.",
      "Collaborated with cross-functional teams to deliver high-quality projects and improve workflows"
    ]
  },
  {
    employer: "Hack Reactor",
    title: "Software Engineering Immersive Resident",
    timeframe: "2022",
    responsibilities: [
      "Delivered educational workshops and one-on-one support for  60+ students through a 1,000-hour program, consistently earning top ratings for approachability and effective communication."
    ]
  },
  {
    employer: "The Flood Law Firm",
    title: "Paralegal",
    timeframe: "2021",
    responsibilities: [
      "Managed 130 personal injury cases by communicating with clients and building their legal files.",
      "Assisted seven attorneys by drafting, finalizing, filing, and notarizing court documents."
    ]
  },
  {
    employer: "Starbucks Coffee Company",
    title: "Barista",
    timeframe: "2019-2020",
    responsibilities: [
      "Cultivated relationships with customers, earning the Partner of the Quarter award.",
      "Trained new employees at multiple locations, ensuring a smooth transition for new team members."
    ]
  },
  {
    employer: "Overbrook School",
    title: "Paraprofessional",
    timeframe: "2017-2018",
    responsibilities: [
      "Supervised and guided 3- and 4-year-olds through indoor and outdoor activities."
    ]
  }
];

export const hobbies: Array<HobbyItem> = [
    {
        name: "Baking",
        image: "./assets/Baking.png",
        link: null,
        description: "I've been baking since I was a kid, and for recipes my motto is: the more complicated the better!  My favorite thing to bake is a batch of french macarons"
    
    },
    {
        name: "Knitting",
        image: "./assets/Knitting.jpeg",
        link: "https://www.ravelry.com/people/jennyandthebets",
        description: "I learned how to knit from my Grandma but only picked it back up again during Covid.  I'm not always on top of it but click to see my Ravelry account!"
    
    },
    {
        name: "Video Games",
        image: "./assets/Isaac.png",
        link: null,
        description: "I was terrible at video games as a kid and am still working on improving.  I tend to go for puzzle games over dexterity-based ones, but my favorite game of all time is the Binding of Isaac"
    
    },
    {
        name: "Board Games",
        image: "./assets/Monopoly.PNG",
        link: null,
        description: "Working at a board game store is a dream-come-true for me!  I can be found multiple times a week playing games with my coworkers!"
    
    },
    {
        name: "Jigsaw Puzzles",
        image: "./assets/Puzzle.PNG",
        link: null,
        description: "My Poppy and I used to do jigsaw puzzles together and I've never given it up as a hobby.  In the past few years I've started attending speed puzzling competitions!"
    
    },
    {
        name: "Obsessing Over my Cat",   
        image: "./assets/Tubby.PNG",    
        link: null,
        description: "I've had my cat since I was 8 years old, he's been with me through everything!  I don't have him with me here in Boston but I make sure to get lots of visits in when I can."
    
    },
    {
        name: "Watching movies",
        image: "./assets/Movies.jpg",
        link: "https://letterboxd.com/jagiri/",
        description: "I've recently become a bit of a self-described 'film buff' and have been working on watching all of the classics I've missed! Click to see my Letterboxd account"
    
    },
]

export const schools: Array<SchoolItem> = [
    {
        name: "Simmons University",
        icon: "./assets/Simmons.jpg",
        degree: "Masters in Library & Information Science",
        graduationYear: "2026",
        notes: null
    },
    {
        name: "University of Connecticut",
        icon: "./assets/UConn.jpg",
        degree: "Bachelor of Arts",
        graduationYear: "2019",
        notes: ["English major", "Linguistics minor", "3.7 GPA,"]
    },
    {
        name: "Hack Reactor",
        icon: "./assets/HackReactor.png",
        degree: "Certificate",
        graduationYear: "2022",
        notes: ["Immersive software engineering bootcamp"]
    },
]
