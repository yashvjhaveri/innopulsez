import type { ComponentType } from "react";
import { DashboardDemo } from "./DashboardDemo";
import { ErpDemo } from "./ErpDemo";
import { PipelineDemo } from "./PipelineDemo";

type Demo = { title: string; text: string; View: ComponentType };

const demos: Record<string, Demo> = {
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
