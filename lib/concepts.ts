// Concept builds, not client work. The page says so too.
export const concepts = [
  {
    slug: "automation-pipelines",
    name: "Order desk for a wholesaler",
    problem:
      "Orders arrive by email, form and phone. Someone types each one into the stock system, then again into accounts, and large orders wait in an inbox for approval.",
    answer:
      "One pipeline takes every order, checks stock, applies the approval limit, sends the invoice and tells the customer. People see only the orders that need a decision.",
    parts: ["Order intake from three channels", "Approval rule with a limit", "Invoice and customer message", "Searchable log of each step"],
  },
  {
    slug: "business-dashboards",
    name: "Weekly view for a retail group",
    problem:
      "Each region sends its own spreadsheet on Friday. By the time they are joined, the figures are out of date and nobody agrees on what counts as a sale.",
    answer:
      "One data store with one definition of each figure, and a single screen that answers the Monday questions by region, by measure and by month.",
    parts: ["Shared definitions", "Region and measure filters", "Month by month trend", "Figures sized for wall or phone"],
  },
  {
    slug: "erp-systems",
    name: "Purchasing to payment for a workshop",
    problem:
      "Purchase requests live in chat, deliveries are noted on paper and accounts finds out about an order when the bill arrives.",
    answer:
      "Three small ERP modules share one record. Approving an order sets budget aside, receiving it raises stock, and the bill is already waiting in accounts.",
    parts: ["Requests and approvals", "Goods received on a phone", "Live stock count", "Supplier bills matched to orders"],
  },
];
