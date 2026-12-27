export type Service = {
  slug: string;
  name: string;
  // Shown in the browser tab and in search results.
  searchTitle: string;
  short: string;
  // Which block formation draws this service.
  shape: number;
  line: string;
  stageTitle: string;
  stageBody: string;
  examples: string[];
  title: string;
  intro: string[];
  signs: string[];
  builds: { name: string; text: string }[];
  steps: { name: string; text: string }[];
  handover: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

// Order matters: the home page tells the story in this order.
export const services: Service[] = [
  {
    slug: "custom-software",
    name: "Custom software",
    searchTitle: "Custom software development",
    short: "Software",
    shape: 1,
    line: "Tools shaped around the way your team already works, for the jobs no off-the-shelf product quite fits.",
    stageTitle: "Software that fits the job",
    stageBody:
      "When a spreadsheet has grown too big or a bought product covers only half the work, we build the tool that covers all of it. It starts with the one job that hurts most and grows module by module, so your team is using it long before the last piece is finished.",
    examples: ["Booking and scheduling systems", "Quoting and pricing tools", "Customer and supplier portals"],
    title: "Custom software built around how you work",
    intro: [
      "Most businesses run on one or two processes that make them different. Those are usually the processes that packaged software handles worst, so they end up in spreadsheets, inboxes and one person's memory.",
      "We turn that process into software. We sit with the people who do the work, map what really happens, and build a tool that follows it. You own the code, and it can grow as the business does.",
    ],
    signs: [
      "A key process lives in a spreadsheet only one person understands",
      "You pay for software and still do half the job by hand",
      "New staff take weeks to learn workarounds",
      "Customers wait because information sits in the wrong place",
    ],
    builds: [
      { name: "Internal tools", text: "Screens for the work your team repeats every day, with the right fields, checks and shortcuts." },
      { name: "Customer portals", text: "A place where customers place orders, follow progress, download documents and pay without calling you." },
      { name: "Booking and scheduling", text: "Calendars that know your staff, rooms, vehicles and rules, and stop double bookings before they happen." },
      { name: "Quoting tools", text: "Price rules in one place, so every quote is right, looks the same and goes out in minutes." },
      { name: "Integrations", text: "Connections to the accounting, payment, email and stock systems you already use." },
      { name: "Rebuilds of old systems", text: "A careful move off software that is slow, unsupported or impossible to change, with your data brought across." },
    ],
    steps: [
      { name: "Map the work", text: "We watch the process as it really runs and agree what the first version must do." },
      { name: "Prototype", text: "You click through the main screens before we build them for real." },
      { name: "Build in slices", text: "Each slice is something your team can use, test and comment on." },
      { name: "Move over", text: "We bring your data across, train the team and stay close while the old way is switched off." },
    ],
    handover: ["The full source code, in your own account", "Written guides for users and developers", "Automated tests for the parts that matter most", "Admin access to everything we set up"],
    faqs: [
      { q: "Is it better to buy something ready made?", a: "Often, yes. If a product covers most of what you need, we will say so and can help set it up. Custom software makes sense when the gap between the product and your work costs you real time every week." },
      { q: "Can it work with the systems we have?", a: "Usually. Most modern products offer a way to connect. We check this at the start, before you commit to a build." },
      { q: "What happens after launch?", a: "You can keep us on for support and new features, or hand the code to your own developers. It is written and documented so either works." },
    ],
    related: ["erp-systems", "automation-pipelines"],
  },
  {
    slug: "automation-pipelines",
    name: "Automation pipelines",
    searchTitle: "Business automation and data pipelines",
    short: "Automation",
    shape: 2,
    line: "Repeat work handed to software, from the first trigger to the final record, with a person involved only where judgement is needed.",
    stageTitle: "Orders that move themselves",
    stageBody:
      "An order arrives, stock is checked, the invoice goes out and the customer hears about it. A pipeline links those steps across the tools you already use, watches for problems and asks a person only when something looks wrong. Nobody copies a cell between two tabs.",
    examples: ["Order to invoice", "Lead capture and follow up", "Document reading and filing"],
    title: "Automation that takes the repeat work away",
    intro: [
      "Every business has work that follows the same steps each time: copy this, check that, send the other. It is easy to do and easy to get wrong, and it eats the hours people should spend on customers.",
      "We build pipelines that do it for you. Each one starts from a clear trigger, moves information between your systems, checks it on the way and leaves a record of what happened. When a case needs judgement, it goes to a person with everything they need to decide.",
    ],
    signs: [
      "The same data is typed into two or more systems",
      "Work stops when one person is on leave",
      "Mistakes are found by customers, not by you",
      "Follow-ups depend on someone remembering",
    ],
    builds: [
      { name: "Order and invoice flows", text: "Orders checked, booked, invoiced and confirmed without retyping, with exceptions set aside for review." },
      { name: "Lead handling", text: "Enquiries captured from forms, email and chat, sorted, assigned and followed up on time." },
      { name: "Document processing", text: "Invoices, forms and contracts read, checked against your records and filed in the right place." },
      { name: "Data syncing", text: "Customers, products and prices kept the same across every system that uses them." },
      { name: "Scheduled reports", text: "The Monday report written and sent before anyone opens a laptop." },
      { name: "Alerts and approvals", text: "The right person told at the right moment, with a button to approve or stop." },
    ],
    steps: [
      { name: "List the repeats", text: "We go through a normal week and note what is repeated, how often and what it costs." },
      { name: "Pick the first one", text: "We start with a task that is frequent, clear and low risk, so the benefit shows early." },
      { name: "Run side by side", text: "The pipeline works next to the manual process until the results match." },
      { name: "Switch and watch", text: "We turn the manual step off and keep alerts on, so any failure is seen straight away." },
    ],
    handover: ["A diagram of every pipeline in plain words", "A log you can search when someone asks what happened", "Alerts sent to the people you choose", "A manual fallback for each critical step"],
    faqs: [
      { q: "Will this replace our current tools?", a: "No. Automation usually sits between the tools you have and moves information from one to the next." },
      { q: "What if something goes wrong at night?", a: "A pipeline stops at the failed step, keeps the item safe and sends an alert. Nothing is lost, and it can be run again once the cause is fixed." },
      { q: "Do we need AI for this?", a: "Not always. Clear rules are cheaper and more predictable. We add AI where the input is messy, such as reading emails or scanned documents." },
    ],
    related: ["ai-agents", "erp-systems"],
  },
  {
    slug: "business-dashboards",
    name: "Business dashboards",
    searchTitle: "Business dashboards and reporting",
    short: "Dashboards",
    shape: 3,
    line: "Live numbers from every system you pay for, on one screen, built around the decisions you make each week.",
    stageTitle: "The whole business on one wall",
    stageBody:
      "Sales sit in one system, stock in another and cash in a third. We bring them together in one live view, agree what each number means and show the few that drive decisions. Monday starts with what to do next, not with exporting reports.",
    examples: ["Owner and board overviews", "Sales and margin tracking", "Operations and stock screens"],
    title: "Dashboards people open every morning",
    intro: [
      "A dashboard is only useful if people trust it and act on it. Many fail because they show everything that can be measured rather than the few things that matter.",
      "We begin with your decisions: what do you need to know on Monday, and what would you do differently if it changed? Then we connect the data, agree on definitions and design a screen that answers those questions at a glance.",
    ],
    signs: [
      "Reports are built by hand and out of date on arrival",
      "Two departments bring different figures to the same meeting",
      "You find out about a bad month after it has ended",
      "The data exists, but nobody can get to it",
    ],
    builds: [
      { name: "Executive overview", text: "Sales, margin, cash and orders on one page, with the changes that deserve attention brought to the top." },
      { name: "Sales dashboards", text: "Pipeline, targets and performance by product, region or salesperson." },
      { name: "Operations screens", text: "Orders, stock and deliveries as they happen, sized for a wall or a phone." },
      { name: "Finance views", text: "Receivables, spending against budget and cash position, taken from your accounts." },
      { name: "Data foundation", text: "One clean store that brings your systems together, so each figure has a single source." },
      { name: "Alerts", text: "A message when a number crosses a line you set, so nobody has to keep watching." },
    ],
    steps: [
      { name: "Start from decisions", text: "We list the questions you need answered and who needs the answer." },
      { name: "Find the data", text: "We trace each figure to its source and settle on one definition." },
      { name: "Design the screen", text: "You see a working draft with your own numbers, not a mock-up." },
      { name: "Refine in use", text: "After a few weeks we remove what nobody looks at and sharpen the rest." },
    ],
    handover: ["Dashboards for desktop, phone and wall screens", "A plain list of what every figure means", "Access levels for each role", "Exports for those who still want a spreadsheet"],
    faqs: [
      { q: "Do we have to change our systems?", a: "No. We read from the systems you have. If one of them cannot share its data, we will tell you early and suggest a way round it." },
      { q: "How live is live?", a: "It depends on the source. Some figures can update within seconds, others once an hour or once a day. We match it to how fast you would act on it." },
      { q: "Who can see what?", a: "You decide. Each person sees only the figures their role allows." },
    ],
    related: ["erp-systems", "custom-software"],
  },
  {
    slug: "erp-systems",
    name: "ERP systems",
    searchTitle: "ERP systems and modules",
    short: "ERP",
    shape: 4,
    line: "Stock, purchasing, sales, people and accounts working from the same record, set up in stages your team can absorb.",
    stageTitle: "One record, every department",
    stageBody:
      "Purchasing raises an order, the warehouse receives it and accounts pays for it, all from the same record. We plan, build and connect ERP modules around your business, one department at a time. Change something once and everyone sees it.",
    examples: ["Inventory and purchasing", "Sales, invoicing and accounts", "People, payroll data and approvals"],
    title: "ERP systems without the big bang",
    intro: [
      "An ERP puts every department on the same information. Done well, it ends the retyping, the arguments over whose figure is right and the month-end scramble. Done badly, it is a year of disruption.",
      "We lower that risk by working in stages. We begin with the module that solves your most expensive problem, get it running, then connect the next. You see results early, and your team learns one change at a time.",
    ],
    signs: [
      "Stock on screen and stock on the shelf never match",
      "Closing the month takes days of chasing",
      "Each department keeps its own version of the customer list",
      "Growth means hiring more people to move paperwork",
    ],
    builds: [
      { name: "Inventory", text: "Stock by location, batch and value, with reorder points and counts done from a phone." },
      { name: "Purchasing", text: "Requests, approvals, supplier orders and deliveries matched to the invoice." },
      { name: "Sales and invoicing", text: "Quotes that become orders, orders that become invoices, with stock and credit checked on the way." },
      { name: "Accounts", text: "Entries created by the work itself, and clean links to your accounting package." },
      { name: "People", text: "Staff records, leave, attendance and approvals in the same place as everything else." },
      { name: "Reporting", text: "Figures across departments without exporting and joining files." },
    ],
    steps: [
      { name: "Map the departments", text: "We follow one order from enquiry to payment and mark every handover." },
      { name: "Plan the stages", text: "We agree the order of modules, what each replaces and how success is judged." },
      { name: "Clean and move data", text: "Old records are checked and tidied before they are brought in." },
      { name: "Go live by module", text: "Each module starts with training and close support before the next begins." },
    ],
    handover: ["Working modules matched to your process", "Roles and approval limits you control", "Training for each department", "A plan for the stages still to come"],
    faqs: [
      { q: "Do you build from scratch or use an existing ERP?", a: "Either, depending on fit. Standard needs are often best served by an existing platform that we configure and extend. Unusual ones may justify custom modules. We compare both with you first." },
      { q: "Do we have to replace everything at once?", a: "No. We work in stages, and the systems you keep can be connected to the new modules." },
      { q: "What about our old data?", a: "We check it, clean it and move what you need. The rest can be archived so it stays searchable." },
    ],
    related: ["business-dashboards", "automation-pipelines"],
  },
  {
    slug: "web-engineering",
    name: "Web engineering",
    searchTitle: "Website design and web engineering",
    short: "Web",
    shape: 5,
    line: "Company sites, shops and web apps that load fast, read well and are easy to find, with interaction that earns its place.",
    stageTitle: "Websites with moving parts",
    stageBody:
      "Your website is often the first conversation a customer has with you. We design and build sites that load quickly, explain clearly and give people something to remember, with search, accessibility and easy editing built in. The one you are scrolling now is a fair sample of how we work.",
    examples: ["Company and product websites", "Online shops", "Web apps and customer portals"],
    title: "Websites that explain, sell and hold attention",
    intro: [
      "A good website does a job. It answers the question that brought someone there, shows them why you are the right choice and makes the next step obvious.",
      "We handle the whole thing: structure, words, design, build and launch. Movement and 3D are used where they help people understand or remember, and the page stays quick and usable for everyone, including on an older phone.",
    ],
    signs: [
      "Your site no longer matches what the company does",
      "Pages are slow, especially on a phone",
      "Every small text change needs a developer",
      "People visit, but few get in touch",
    ],
    builds: [
      { name: "Company websites", text: "Clear pages that say what you do, who it is for and how to start." },
      { name: "Product and launch sites", text: "A focused story with interaction and 3D that shows the product at its best." },
      { name: "Online shops", text: "Catalogue, checkout and payments, connected to your stock and orders." },
      { name: "Web apps", text: "Full applications in the browser, with accounts, roles and live data." },
      { name: "Content editing", text: "A simple editor, so your team can publish without calling us." },
      { name: "Speed and search work", text: "Repairs to an existing site so that it loads faster and is easier to find." },
    ],
    steps: [
      { name: "Agree the message", text: "We decide who the site is for and what each page has to achieve." },
      { name: "Design the key page", text: "You approve one finished page before the rest is designed." },
      { name: "Build and fill", text: "Pages are built with real content and checked on real screen sizes." },
      { name: "Launch and measure", text: "We redirect old links, watch how people use the site and improve it." },
    ],
    handover: ["The site, its code and every account in your name", "An editor your team can use", "Redirects from your old pages", "Speed, accessibility and search checks"],
    faqs: [
      { q: "Will animation slow the site down?", a: "Not if it is built with care. Text appears first, heavier parts load after it, and people who turn motion off get a still version." },
      { q: "Can we edit it ourselves?", a: "Yes. We set up an editor for the parts you expect to change and show your team how to use it." },
      { q: "Can you improve the site we have?", a: "Yes. If the foundation is sound, a repair can be better value than a rebuild. We look at it first and tell you which we would choose." },
    ],
    related: ["app-development", "custom-software"],
  },
  {
    slug: "app-development",
    name: "App development",
    searchTitle: "Mobile and web app development",
    short: "Apps",
    shape: 6,
    line: "Phone apps for customers and field teams, connected to the systems your office uses and dependable when the signal is not.",
    stageTitle: "Your business, pocket sized",
    stageBody:
      "Customers want to book, track and pay from a phone. Field teams need today's jobs, even without a signal. We design and build apps for iPhone and Android that connect to the systems your office already uses, and take them through to the app stores.",
    examples: ["Customer apps and loyalty", "Field service and delivery", "Internal staff apps"],
    title: "Apps people keep on their phone",
    intro: [
      "An app earns its place on a phone by doing one thing better than any other way of doing it. We help you find that one thing, then design around it.",
      "We build for iPhone and Android, connect the app to your existing systems and handle the store listings. If a good mobile website would serve you better, we will tell you before you spend money on an app.",
    ],
    signs: [
      "Field staff call the office to find out what is next",
      "Customers ask for updates they could look up themselves",
      "Paper forms are typed in again at the end of the day",
      "Your mobile site is used daily by the same people",
    ],
    builds: [
      { name: "Customer apps", text: "Ordering, booking, tracking, payments and messages in your own brand." },
      { name: "Field service apps", text: "Jobs, routes, photos and signatures, saved on the phone and sent when it is back online." },
      { name: "Delivery apps", text: "Stops, proof of delivery and live status for the office and the customer." },
      { name: "Staff apps", text: "Rotas, requests, news and approvals for people who do not sit at a desk." },
      { name: "The system behind it", text: "Accounts, data, notifications and an admin area to run it all." },
      { name: "Store release", text: "Listings, reviews and updates for the App Store and Google Play." },
    ],
    steps: [
      { name: "Find the one job", text: "We agree the task the app must do better than anything else." },
      { name: "Test on a phone", text: "You hold a clickable version in your hand before we build it." },
      { name: "Build and pilot", text: "A small group uses it for real work, and we fix what they find." },
      { name: "Release and update", text: "We submit it to the stores and plan the updates that follow." },
    ],
    handover: ["Apps published under your own store accounts", "The full source code", "An admin area for your team", "A plan for updates as phones change"],
    faqs: [
      { q: "Do you build for both iPhone and Android?", a: "Yes. In most cases one shared codebase serves both, which keeps cost and upkeep down." },
      { q: "Does it work offline?", a: "It can. For field teams we usually store the day's work on the phone and sync when the connection returns." },
      { q: "Do we need an app at all?", a: "Sometimes a mobile website is enough. An app makes sense for frequent use, offline work, notifications or the camera." },
    ],
    related: ["web-engineering", "custom-software"],
  },
  {
    slug: "ai-agents",
    name: "AI agents",
    searchTitle: "AI agents and chatbots for business",
    short: "AI agents",
    shape: 7,
    line: "Chat and voice assistants that answer from your own information, complete simple tasks and pass the rest to a person.",
    stageTitle: "Someone always picks up",
    stageBody:
      "A customer asks at midnight, in their own language, and gets an answer based on your own information. Our chat and voice agents handle common questions, book appointments and check orders, then hand over to a person, with the conversation attached, when it matters.",
    examples: ["Customer support chat", "Voice agents for calls", "Assistants for your own staff"],
    title: "AI agents that know when to ask a person",
    intro: [
      "Most questions a business receives are the same twenty questions. An AI agent can answer those at any hour, in several languages, using the information you give it.",
      "The care is in the limits. We decide with you what the agent may answer, what it may do and when it must stop and hand over. Then we test it on real questions before any customer meets it.",
    ],
    signs: [
      "The phone rings with the same questions all day",
      "Enquiries that arrive at night wait until morning",
      "You serve customers in languages your team does not speak",
      "Staff search old emails to find an answer",
    ],
    builds: [
      { name: "Support chat", text: "An assistant on your site or messaging app that answers from your own guides, prices and policies." },
      { name: "Voice agents", text: "Calls answered in a natural voice for bookings, opening hours, order status and routing." },
      { name: "Booking assistants", text: "Appointments made, moved and confirmed directly in your calendar." },
      { name: "Staff assistants", text: "Quick answers from your manuals, contracts and past projects, with a link to the source." },
      { name: "Sorting and drafting", text: "Incoming messages labelled and passed on, with a draft reply ready for a person to check." },
      { name: "Handover and review", text: "Conversations passed to your team in full, and a simple way to correct weak answers." },
    ],
    steps: [
      { name: "Collect the questions", text: "We gather what people really ask and the answers you want given." },
      { name: "Set the limits", text: "We agree what the agent may say and do, and when it hands over." },
      { name: "Test hard", text: "We try real, awkward and hostile questions before launch." },
      { name: "Start small", text: "It begins with one channel and grows as you gain confidence." },
    ],
    handover: ["An agent trained on your own information", "Rules for handover that you can change", "A record of conversations to review", "Clear notice to customers that they are talking to an AI"],
    faqs: [
      { q: "Can it give a wrong answer?", a: "Yes, any AI can. We reduce the risk by limiting it to your information, testing it on real questions and making it hand over when it is unsure." },
      { q: "Will customers know it is an AI?", a: "Yes. We recommend saying so plainly at the start, with an easy way to reach a person." },
      { q: "Where does our data go?", a: "It depends on the tools chosen. We explain the options, where data is stored and who can see it before anything is connected." },
    ],
    related: ["automation-pipelines", "web-engineering"],
  },
];

export const findService = (slug: string) => services.find((s) => s.slug === slug);
