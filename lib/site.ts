export const LIVE = false;
export const BASE_URL = "https://seasidecc.com";

export const site = {
  name: "Seaside Counseling & Wellness",
  phone: "(854) 205-0552",
  phoneHref: "tel:+18542050552",
  email: "Support@SeasideCC.com",
  address: "1435 Stuart Engals Blvd., Suite 201",
  city: "Mt. Pleasant, SC 29464",
  street: "1435 Stuart Engals Blvd., Suite 201",
  locality: "Mount Pleasant",
  region: "SC",
  zip: "29464",
  facebook: "https://www.facebook.com/profile.php?id=61570333900119",
  instagram: "https://www.instagram.com/seasidecounselingwellness/",
  portal: "https://www.valant.io/prospectivepatient/SeasideCounselingandWellness",
  hours: [["Monday – Thursday", "9 a.m. – 6 p.m."], ["Friday", "9 a.m. – 4 p.m."], ["Saturday", "By appointment"]] as [string, string][],
};

export const logo = "/img/logo.png";
export const logoWhite = "/img/logo-white.png";
export const heroImage = "/img/scenes/hero-beach.webp";
export const heroVideo = "/img/hero.mp4";
export const heroPoster = "/img/hero-poster.webp";

export const insurers = ["Aetna", "Blue Cross Blue Shield", "Cigna / Evernorth", "Optum / United", "Medicare", "TRICARE East", "Ambetter", "First Health"];

export const concerns = ["Anxiety", "Depression", "Trauma & PTSD", "Grief & loss", "OCD", "ADHD", "Bipolar disorder", "Life transitions", "Stress & burnout", "Self-esteem", "Relationship issues", "Divorce", "Premarital counseling", "Parenting", "Substance use", "LGBTQ+ concerns", "Anger", "Family conflict"];

export type Service = {
  slug: string; title: string; short: string; blurb: string; href: string; featured?: boolean;
  intro: string; who: string[]; expect: { t: string; d: string }[]; seoTitle: string; seoDesc: string; image?: string;
};

export const services: Service[] = [
  { slug: "medication-management", title: "Medication Management", short: "Medication", blurb: "Psychiatric medication care that works hand in hand with your therapy, under one roof.", href: "/medication-management", featured: true, intro: "", who: [], expect: [], seoTitle: "", seoDesc: "" },
  { slug: "individual-therapy", title: "Individual Therapy", short: "Individual", blurb: "Anxiety, depression, stress, grief, trauma and the transitions that knock life off balance.", href: "/services/individual-therapy", image: "/img/scenes/scarf-beach.webp",
    intro: "One-on-one time with a licensed clinician to understand what you're carrying, build practical coping skills and make lasting change. Whether you're in crisis or just feel stuck, we'll meet you where you are.",
    who: ["Anxiety & panic", "Depression", "Trauma & PTSD", "Grief & loss", "Stress & burnout", "Self-esteem", "Life transitions", "ADHD"],
    expect: [{ t: "A real fit", d: "We match you with a clinician whose specialty and style suit your goals." }, { t: "Evidence-based care", d: "CBT, ACT, EMDR, mindfulness and other proven approaches, tailored to you." }, { t: "Your pace", d: "Weekly or every other week, in our office, outdoors or online." }],
    seoTitle: "Individual Therapy in Mount Pleasant, SC", seoDesc: "Licensed therapists in Mount Pleasant, SC for anxiety, depression, trauma, grief and life transitions. In-person and online. Most insurance accepted." },
  { slug: "couples-counseling", title: "Couples Counseling", short: "Couples", blurb: "Communication, conflict, trust and intimacy, for partners at any stage.", href: "/services/couples-counseling", image: "/img/scenes/dock-sunset.webp",
    intro: "Whether you're dating, engaged, married or deciding what's next, couples counseling gives you both a neutral space to be heard, break unhealthy patterns and reconnect.",
    who: ["Communication breakdowns", "Recurring conflict", "Trust & infidelity", "Intimacy", "Premarital counseling", "Life transitions", "Blended families"],
    expect: [{ t: "Both voices heard", d: "Your therapist stays neutral and helps each partner feel understood." }, { t: "Practical tools", d: "Skills for listening, repair and handling conflict you can use at home." }, { t: "Clear goals", d: "We define what better looks like for you as a couple, and track it." }],
    seoTitle: "Couples Counseling in Mount Pleasant, SC", seoDesc: "Couples and marriage counseling in Mount Pleasant, SC. Improve communication, rebuild trust and reconnect. In-person and online sessions." },
  { slug: "family-child-therapy", title: "Family & Child Therapy", short: "Family & Kids", blurb: "Parenting, blended families and play therapy for kids who need a different way to talk.", href: "/services/family-child-therapy", image: "/img/scenes/hero-beach.webp",
    intro: "Support for parents, children and the whole household. From play therapy for young kids to family sessions that ease conflict, we help families communicate and adjust to change together.",
    who: ["Play therapy for children", "ADHD & behavior", "Autism support", "Teen anxiety & depression", "Parenting challenges", "Blended families", "Divorce & co-parenting"],
    expect: [{ t: "Kid-friendly care", d: "Certified play therapy and clinicians experienced with children and teens." }, { t: "Parents included", d: "Regular check-ins so you know how to support progress at home." }, { t: "Whole-family view", d: "Family sessions that strengthen how everyone relates, not just one person." }],
    seoTitle: "Family & Child Therapy in Mount Pleasant, SC", seoDesc: "Child, teen and family therapy in Mount Pleasant, SC, including certified play therapy, ADHD support and parenting help." },
  { slug: "walk-and-talk-therapy", title: "Walk & Talk Therapy", short: "Walk & Talk", blurb: "Sessions outdoors, side by side. Movement and fresh air make hard conversations easier.", href: "/services/walk-and-talk-therapy", image: "/img/scenes/walk-outdoors.webp",
    intro: "Therapy doesn't always have to happen sitting still. Walk & Talk sessions take place outdoors at parks, trails or the beach, at a pace you set. Many people find it easier to open up side by side than face to face.",
    who: ["Anxiety & stress", "Depression", "Grief", "Life transitions", "Teens who resist the office", "Anyone who feels restless sitting still"],
    expect: [{ t: "Same length, new setting", d: "Sessions run about 50–55 minutes, just like in the office." }, { t: "Privacy protected", d: "Your therapist chooses routes and takes steps to keep conversations private." }, { t: "Come as you are", d: "Wear comfortable shoes and dress for the weather. There's no need to walk fast." }],
    seoTitle: "Walk & Talk Therapy in Mount Pleasant, SC", seoDesc: "Outdoor walk and talk therapy in Mount Pleasant, SC. Counseling at parks, trails and beaches for anxiety, depression, grief and stress." },
  { slug: "online-therapy", title: "Online Therapy Across SC", short: "Online", blurb: "Secure video sessions from anywhere in South Carolina, with the same clinicians.", href: "/services/online-therapy", image: "/img/scenes/lake-calm.webp",
    intro: "Get the same care from home. Our clinicians are licensed in South Carolina and meet clients by secure video statewide, from Greenville and Columbia to Myrtle Beach, Florence and Hilton Head.",
    who: ["Busy schedules", "Rural or out-of-town clients", "Limited mobility", "Parents without childcare", "Anyone more comfortable at home"],
    expect: [{ t: "Secure & private", d: "HIPAA-compliant video, so nothing to download that isn't protected." }, { t: "Same team", d: "The same licensed clinicians who see clients in our Mount Pleasant office." }, { t: "Insurance works here too", d: "Most plans cover telehealth the same as in-person sessions." }],
    seoTitle: "Online Therapy in South Carolina | Telehealth Counseling", seoDesc: "Secure online therapy anywhere in South Carolina, including Greenville, Columbia, Myrtle Beach, Florence and Hilton Head. Licensed SC clinicians." },
];

export const serviceAreas = ["Greenville", "Columbia", "Myrtle Beach", "Florence", "Hilton Head", "Charleston", "Summerville", "Rock Hill"];

export type Age = "Children" | "Teens" | "Adults" | "Couples" | "Families";
export type Clinician = { slug: string; name: string; creds: string; role?: string; focus: string[]; ages: Age[]; approaches: string[]; bio: string; personal?: string; photo: string; candids?: string[] };

export const team: Clinician[] = [
  { slug: "lisa-glavin", name: "Lisa Glavin", creds: "LPCS", role: "Clinical Director", focus: ["Adults", "Couples", "Families"], ages: ["Adults", "Couples", "Families"], approaches: ["Client-centered", "Evidence-based"], bio: "Lisa brings a long career in mental health across Charleston-area settings and works with adults, couples and families. Her approach is flexible and client-centered, drawing on evidence-based interventions. As Clinical Director she supervises associate therapists and oversees clinical care at Seaside.", photo: "/img/team/lisa-glavin.webp", candids: ["/img/team/lisa-glavin-1.webp", "/img/team/lisa-glavin-2.webp"] },
  { slug: "angela-ordyniec", name: "Angela Ordyniec", creds: "MA, LISW-CP", role: "Clinical Social Worker", focus: ["Grief & loss", "Life transitions", "Anxiety", "Nutrition & mood"], ages: ["Adults"], approaches: ["ACT", "CBT", "Integrative nutrition"], bio: "Angela has 20 years of experience in nonprofit and private practice, helping adults through life transitions, grief, relationship challenges, anxiety and depression. She uses ACT and CBT and holds a certificate in Nutrition and Integrative Medicine for Mental Health from Adelphi University.", personal: "Cooking, the beach and a good book.", photo: "/img/team/angela-ordyniec.webp", candids: ["/img/team/angela-ordyniec-1.webp", "/img/team/angela-ordyniec-2.webp"] },
  { slug: "john-tressy", name: "John Tressy", creds: "LPCS", role: "Counselor Supervisor", focus: ["Trauma", "Mindfulness", "ACT", "CBT"], ages: ["Adults"], approaches: ["Trauma-informed", "Mindfulness", "ACT", "CBT", "Solution-focused"], bio: "John is a Licensed Professional Counselor, Counselor Supervisor and Victim Service Provider with over a decade of experience. He takes a trauma-informed, integrative approach that blends mindfulness, solution-focused strategies, ACT and CBT.", personal: "Superhero movies, his wife and their three rescue dogs.", photo: "/img/team/john-tressy.webp", candids: ["/img/team/john-tressy-1.webp", "/img/team/john-tressy-2.webp"] },
  { slug: "ryan-horn", name: "Ryan Horn", creds: "LPC", focus: ["Anxiety", "Grief", "TF-CBT", "LGBTQ+"], ages: ["Teens", "Adults"], approaches: ["TF-CBT", "CBT"], bio: "Ryan is certified in Trauma-Focused Cognitive Behavioral Therapy and earned his degree from Georgia Southern University. He works with teens, adults and marginalized communities, including LGBTQ+ clients, on anxiety, depression, grief and relationships.", personal: "Travel and time outdoors.", photo: "/img/team/ryan-horn.webp", candids: ["/img/team/ryan-horn-1.webp", "/img/team/ryan-horn-2.webp"] },
  { slug: "elyse-jones", name: "Elyse Jones", creds: "LPC", focus: ["Trauma-informed", "Solution-focused", "CBT"], ages: ["Adults"], approaches: ["Person-centered", "Solution-focused", "CBT"], bio: "Elyse works from person-centered, solution-focused and CBT frameworks with close attention to trauma and multicultural factors. Her background spans domestic violence shelters, substance use programs and clinic settings, and she's passionate about reducing mental health stigma.", personal: "Beach days with her dog, Etta.", photo: "/img/team/elyse-jones.webp", candids: ["/img/team/elyse-jones-1.webp", "/img/team/elyse-jones-2.webp"] },
  { slug: "brienne-rogers", name: "Brienne Rogers", creds: "LPC", focus: ["Play therapy", "Children", "Adults"], ages: ["Children", "Adults"], approaches: ["Play therapy", "Person-centered"], bio: "Brienne is a certified Play Therapist with an Education Specialist degree from the University of South Carolina. She works with clients of all ages, using play therapy with children and traditional counseling with adults.", personal: "The beach and exploring with her puppy, Knox.", photo: "/img/team/brienne-rogers.webp", candids: ["/img/team/brienne-rogers-1.webp", "/img/team/brienne-rogers-2.webp"] },
  { slug: "susan-bowers", name: "Susan Bowers", creds: "LPC", focus: ["Family of origin", "Relationships", "Coping skills"], ages: ["Adults", "Couples", "Families"], approaches: ["Collaborative", "Compassion-focused"], bio: "Susan helps individuals, couples and families work through family-of-origin patterns and other issues that shape relationships and well-being. Her approach is collaborative and compassionate, grounded in respect, empathy and personal growth.", photo: "/img/team/susan-bowers.webp", candids: ["/img/team/susan-bowers-1.webp", "/img/team/susan-bowers-2.webp"] },
  { slug: "liz-sartori", name: "Liz Sartori", creds: "LISW-CP", focus: ["Substance use recovery", "Relationships", "Motivational Interviewing"], ages: ["Adults", "Couples"], approaches: ["CBT", "Motivational Interviewing", "Relapse prevention"], bio: "Liz has more than two decades of experience and a degree from the Rutgers University School of Social Work, following earlier careers in education and law. She works with individuals and couples on mental health, substance use recovery and relationship struggles.", personal: "Travel, reading, family and their Goldendoodles.", photo: "/img/team/liz-sartori.webp", candids: ["/img/team/liz-sartori-1.webp", "/img/team/liz-sartori-2.webp"] },
  { slug: "lizzy-winn", name: "Lizzy Winn", creds: "LISW", focus: ["ADHD", "Autism", "Self-regulation"], ages: ["Children"], approaches: ["Social-emotional skills", "Behavioral"], bio: "Lizzy is a Licensed Independent Social Worker with experience supporting children in local schools, including kids with ADHD, autism and behavioral challenges. She focuses on building self-regulation and social-emotional skills. She graduated from Marywood University.", personal: "The beach, reading and workout classes.", photo: "/img/team/lizzy-winn.webp", candids: ["/img/team/lizzy-winn-1.webp", "/img/team/lizzy-winn-2.webp"] },
  { slug: "adam-reed", name: "Adam Reed", creds: "LPCA", focus: ["Anxiety", "ADHD", "Identity", "Bilingual"], ages: ["Children", "Teens", "Adults", "Couples", "Families"], approaches: ["CBT", "Solution-focused", "Attachment-based", "Existential"], bio: "Adam is a bilingual therapist who works with children, teens, adults, couples and families on anxiety, depression, ADHD and school or work stress. His experience includes inpatient psychiatry, outpatient care and school-based behavioral health through MUSC.", personal: "Music, travel and bike rides with his dog, Miles.", photo: "/img/team/adam-reed.webp" },
  { slug: "victoria-stevens", name: "Victoria Stevens", creds: "LPCA", focus: ["Anxiety", "Depression", "Self-esteem"], ages: ["Adults"], approaches: ["Collaborative", "Strengths-based"], bio: "Victoria helps clients build self-acceptance and resilience, drawing on her education in human development and mental health. She works with anxiety, depression, life transitions, relationships and self-esteem using a collaborative, tailored approach.", personal: "Running, fantasy novels and family time.", photo: "/img/team/victoria-stevens.webp", candids: ["/img/team/victoria-stevens-1.webp", "/img/team/victoria-stevens-2.webp"] },
  { slug: "erin-bailey", name: "Erin Bailey", creds: "LPCA", focus: ["Anxiety", "Grief", "Life transitions"], ages: ["Children", "Teens", "Adults"], approaches: ["Person-centered", "Strengths-based"], bio: "Erin holds a bachelor's in Psychology and a master's in Clinical Mental Health Counseling from Mississippi State University. She uses a person-centered, strengths-based approach with children, teens and adults facing anxiety, depression, grief and life transitions.", personal: "Beach days, reading, her dog Goose and new coffee shops.", photo: "/img/team/erin-bailey.webp", candids: ["/img/team/erin-bailey-1.webp", "/img/team/erin-bailey-2.webp"] },
  { slug: "justine-autry", name: "Justine Autry", creds: "LPCA", focus: ["Trauma", "Anxiety", "Relationships"], ages: ["Adults"], approaches: ["CBT", "Mindfulness", "Trauma-informed"], bio: "Justine works with adults on anxiety, depression, trauma, grief, life transitions and relationships. She integrates CBT, person-centered techniques, mindfulness and trauma-informed care, with experience in domestic violence and substance use recovery programs.", personal: "Yoga, book club and her three kids.", photo: "/img/team/justine-autry.webp", candids: ["/img/team/justine-autry-1.webp", "/img/team/justine-autry-2.webp"] },
  { slug: "amy-chitwood", name: "Amy Chitwood", creds: "LPC-A", focus: ["EMDR", "Trauma", "Couples", "Attachment"], ages: ["Teens", "Adults", "Couples"], approaches: ["EMDR", "CBT", "Family Systems", "Attachment-based"], bio: "Amy works with teens, adults and couples on anxiety, depression, trauma and relationship concerns. She uses CBT, Family Systems, attachment-based approaches and EMDR, and can incorporate process art, sandtray or faith when clients want it.", personal: "Photography, working with clay and time with her kids.", photo: "/img/team/amy-chitwood.webp" },
];

export const faqs = [
  { q: "Do you take my insurance?", a: `We're in network with ${insurers.join(", ")}. If your plan isn't listed, call or email us and we'll explore options. A discounted self-pay rate is also available.` },
  { q: "How do I pick the right therapist?", a: "You don't have to. A Client Specialist learns your goals, schedule and preferences, then matches you with the clinician who fits best. If the fit isn't right, we'll help you switch, no awkwardness." },
  { q: "Can I do sessions online?", a: "Yes. Secure video sessions are available to anyone in South Carolina, with the same clinicians who see clients in our Mount Pleasant office." },
  { q: "How soon can I be seen?", a: "Request an appointment online or call us, and a Client Specialist will reach out with current openings." },
  { q: "Do you offer medication management?", a: "Yes. Medication management is coordinated with your therapy, so your care team works from the same plan." },
  { q: "How long is a session?", a: "Most therapy sessions run 50–55 minutes, whether in the office, outdoors or online." },
  { q: "Do you see children and teens?", a: "Yes. Several clinicians specialize in children and adolescents, including certified play therapy." },
  { q: "What if I'm in crisis?", a: "Call or text 988 for the Suicide & Crisis Lifeline, available 24/7, or call 911 in an emergency. We're not a crisis service, but we're here for ongoing support." },
];
