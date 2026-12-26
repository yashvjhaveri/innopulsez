import type { ComponentType } from "react";
import { AgentDemo } from "./AgentDemo";
import { AppDemo } from "./AppDemo";
import { DashboardDemo } from "./DashboardDemo";
import { ErpDemo } from "./ErpDemo";
import { PipelineDemo } from "./PipelineDemo";
import { SoftwareDemo } from "./SoftwareDemo";
import { WebDemo } from "./WebDemo";

type Demo = { title: string; text: string; View: ComponentType };

const demos: Record<string, Demo> = {
  "custom-software": {
    title: "Plan your own system.",
    text: "Turn modules on and off. Each new one connects to what is already there, which is where the time is saved.",
    View: SoftwareDemo,
  },
  "web-engineering": {
    title: "Build a page, layer by layer.",
    text: "The words never change. Add layout, type, colour and interaction, and see what each one does for the same page.",
    View: WebDemo,
  },
  "app-development": {
    title: "Lose the signal, keep working.",
    text: "Finish jobs on the phone and watch the office update. Then go offline, finish another, and reconnect. Sample data.",
    View: AppDemo,
  },
  "ai-agents": {
    title: "Ask, and see where it stops.",
    text: "A scripted example of how an agent behaves. It shows the source of each answer and hands over when it should.",
    View: AgentDemo,
  },
  "automation-pipelines": {
    title: "Send an order through.",
    text: "Pick an order and run it. The large one goes over the approval limit, so the pipeline stops and asks you. Sample data.",
    View: PipelineDemo,
  },
  "business-dashboards": {
    title: "Change the question.",
    text: "Switch region or measure and every figure follows, because they all come from the same data. Sample data.",
    View: DashboardDemo,
  },
  "erp-systems": {
    title: "Approve once, update everywhere.",
    text: "Approve a purchase order, then receive the goods. Watch stock, spending and the accounts change together. Sample data.",
    View: ErpDemo,
  },
};

export const demoFor = (slug: string) => demos[slug];
