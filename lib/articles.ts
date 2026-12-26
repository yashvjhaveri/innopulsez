export type Article = {
  slug: string;
  title: string;
  summary: string;
  service: string;
  sections: { heading: string; text: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "when-a-spreadsheet-should-become-software",
    title: "When a spreadsheet should become software",
    summary: "Spreadsheets are a good place to start and a hard place to stay. Four signs that yours has outgrown itself, and how to move without losing what works.",
    service: "custom-software",
    sections: [
      {
        heading: "Spreadsheets are not the enemy",
        text: [
          "A spreadsheet is quick, flexible and understood by almost everyone. For a new process that changes every week, it is often the right tool. Building software too early freezes a process before you know what it should be.",
          "The trouble begins when the process settles, more people depend on it and the file quietly becomes a system that nobody designed.",
        ],
      },
      {
        heading: "Four signs it has outgrown itself",
        text: [
          "First, people are afraid to touch it. If a single wrong keystroke can break a formula that others rely on, the file has become fragile.",
          "Second, there is more than one copy, and people ask each other which is the latest. Third, the same information is typed into the sheet and into another system. Fourth, you cannot tell who changed something, or when.",
          "One of these is a nuisance. Two or more usually cost more than they appear to, because the cost is spread over many people in small amounts.",
        ],
      },
      {
        heading: "Move the process, not the file",
        text: [
          "The common mistake is to copy the spreadsheet into software column by column. Many of those columns exist only because of the spreadsheet's limits.",
          "Start by writing down the decisions the file supports and the steps people take around it. Build the smallest version that supports the most frequent decision, run it beside the sheet for a short while and compare the results. Retire the sheet when people stop opening it.",
        ],
      },
      {
        heading: "When to leave it alone",
        text: ["If one person uses the file, a mistake is cheap and the process still changes often, keep it. Software is worth building when it removes a cost you can point to."],
      },
    ],
  },
  {
    slug: "what-to-automate-first",
    title: "What to automate first",
    summary: "The best first automation is rarely the most impressive one. A simple way to choose a task that is worth the effort and safe to hand over.",
    service: "automation-pipelines",
    sections: [
      {
        heading: "Resist the big one",
        text: [
          "Teams often want to begin with the most painful process. It is usually painful because it is complicated, full of exceptions and tied to several departments. That makes it a poor place to learn.",
          "A first automation should be dull. It should work, be noticed and give people confidence in the next.",
        ],
      },
      {
        heading: "Score three things",
        text: [
          "Write down the repeated tasks from a normal week. For each, ask three questions. How often does it happen? How clear are the rules? What does a mistake cost?",
          "The best candidate happens often, follows rules you can write on one page and causes little harm if it goes wrong once. Sending confirmations, copying new customers into a second system and building a weekly report are typical examples.",
        ],
      },
      {
        heading: "Fix it before you automate it",
        text: [
          "Automating a bad process makes it fail faster. Before building anything, ask why each step exists. Some steps are there because of a system you no longer use, and they can simply go.",
        ],
      },
      {
        heading: "Keep a person in the loop",
        text: [
          "Decide in advance what the automation should do when it is unsure. The answer should never be to guess. It should stop, keep the item safe and tell a named person.",
          "Run the new pipeline beside the manual process until the results match. The comparison will show you exceptions that nobody mentioned, because the people who handle them no longer notice.",
        ],
      },
    ],
  },
  {
    slug: "erp-buy-build-or-both",
    title: "ERP: buy, build or both",
    summary: "The choice is less about technology than about which parts of your business are ordinary and which are not. How to tell them apart.",
    service: "erp-systems",
    sections: [
      {
        heading: "Most of your business is ordinary",
        text: [
          "That is good news. Ledgers, purchase orders and leave requests work in much the same way in most companies, and mature products have handled them for decades. Rebuilding them from nothing is rarely a sound use of money.",
        ],
      },
      {
        heading: "Find the part that is not",
        text: [
          "Nearly every company also has a process that sets it apart: how it prices, schedules, mixes, assembles or delivers. Forcing that process into a standard product can remove the very thing customers choose you for.",
          "Ask what your competitors would find hard to copy. That is where custom work may pay off.",
        ],
      },
      {
        heading: "Buying has costs beyond the licence",
        text: [
          "A bought ERP needs configuration, data cleaning, training and connections to other tools. Heavy customisation of a standard product can leave you with the drawbacks of both choices, since each update may break what was changed.",
          "A useful rule is to configure freely, extend at the edges and avoid altering the core.",
        ],
      },
      {
        heading: "The middle road",
        text: [
          "Many companies do best with a standard core and custom modules around it. The core keeps the books. The custom parts handle the work that is truly yours, and the two exchange data through a clear connection.",
          "Whichever road you take, go one department at a time. A staged rollout gives you a chance to learn before the stakes are high.",
        ],
      },
    ],
  },
];

export const findArticle = (slug: string) => articles.find((a) => a.slug === slug);
