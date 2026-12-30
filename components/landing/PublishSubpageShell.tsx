"use client";

import React, { useEffect, useRef } from "react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { ensureThree } from "./publishStageEngine";
import { mountSubpageDepthScene } from "./publishDepthEngine";

type PanelRow = [icon: string, title: string, copy: string, href?: string];

const PANELS: Record<string, PanelRow[]> = {
  products: [
    ["chat", "Nexativ AI", "Ask a question about SAP data", "/products/nexativ-ai"],
    ["pos", "Nexativ POS", "Bill and update stock at checkout", "/products/nexativ-pos"],
    ["wms", "Nexativ WMS", "Track goods from receipt to dispatch", "/services/wms-integration"],
    ["phone", "Nexativ App", "Check prices and availability on the go", "/products/nexativ-app"],
    ["trend", "Nexativ BI", "Analyse sales, margins and stock", "/services/power-bi"],
  ],
  about: [
    ["pin", "Based in Chennai", "Working with businesses across India"],
    ["users", "Consultants and engineers", "One team from discovery to launch"],
    ["support", "After go-live", "Support for everyday operations"],
  ],
  clients: [
    ["pos", "Retail", "Checkout, promotions and replenishment", "/industries/retail-erp"],
    ["layers", "Apparel", "Buyer orders and production tracking", "/industries/apparel-erp"],
    ["box", "Manufacturing", "Material planning and quality checks", "/industries/manufacturing-erp"],
  ],
  careers: [
    ["users", "Consulting", "Map workflows with the people who use them"],
    ["erp", "Engineering", "Connect SAP to the tools teams rely on"],
    ["support", "Support", "Resolve issues across stores and warehouses"],
  ],
  support: [
    ["support", "Client portal", "Open or track a ticket", "https://support.techative.in/"],
    ["phone", "Call us", "+91 97888 82076", "tel:+919788882076"],
    ["mail", "Email support", "info@techative.in", "mailto:info@techative.in"],
  ],
  blog: [
    ["box", "01   Match item codes", "Check how units and cartons are recorded"],
    ["wms", "02   Trace stock", "Compare quantities across bins"],
    ["loop", "03   Test returns", "Keep damaged goods out of saleable stock"],
  ],
  "case-studies": [
    ["pos", "Checkout and billing", "See how stores handled peak demand", "/insights/case-studies/kerala-electronics-retail-fast-pos"],
    ["trend", "Stock planning", "Explore automated replenishment", "/insights/case-studies/karnataka-electronics-retail-rol-automation"],
    ["layers", "Production", "Follow an apparel line", "/insights/case-studies/apparel-manufacturing-production-management"],
  ],
};

const JOURNEY_DETAILS: Record<
  string,
  {
    kind: string;
    heading: string;
    lead: string;
    tabs: [string, string, string, string];
    captions: [string, string, string, string];
    stepNames: [string, string, string, string];
    stepDetails: [string, string, string, string];
    examples: string[];
  }
> = {
  "apparel-erp": {
    kind: "shirt",
    heading: "From fabric to finished garment.",
    lead: "Follow each buyer order through cutting, stitching, quality checks and dispatch in SAP Business One.",
    tabs: ["Style", "Cutting", "Stitching", "Dispatch"],
    captions: [
      "Approve the colour and size matrix.",
      "Issue fabric by roll and batch.",
      "Track work in progress by line.",
      "Match packed cartons to the buyer order.",
    ],
    stepNames: ["Define the style", "Cut the fabric", "Stitch the bundle", "Pack by size"],
    stepDetails: [
      "A buyer orders one style in three sizes. The approved colour and size breakdown follows the order into production.",
      "Record the roll issued to the cutting table. Each bundle keeps its link to the original lot.",
      "Compare cut quantities with stitched output to see which line is waiting for work.",
      "Scan the packed cartons against the order to catch missing sizes before shipment.",
    ],
    examples: [
      "layers Style A12|erp Cut plan",
      "send 80 issued|box 76 returned",
      "target Seam defect|pin Batch 24",
      "layers 120 m roll|box 8 m left",
      "layers Indigo|box S · M · L",
      "rupee Order cost|trend Margin",
    ],
  },
  "retail-erp": {
    kind: "pos",
    heading: "Every counter. One inventory.",
    lead: "Follow a sale from the first scan to a stock transfer between stores.",
    tabs: ["Scan", "Offer", "Payment", "Transfer"],
    captions: [
      "Identify the item and selling price.",
      "Apply eligible promotions at checkout.",
      "Post the invoice to SAP Business One.",
      "Request stock from the other branch.",
    ],
    stepNames: ["Look up the item", "Apply the offer", "Post the sale", "Replenish the store"],
    stepDetails: [
      "The cashier scans a shirt. The barcode identifies the correct size and selling price.",
      "A promotion applies to this item. The cashier sees the discount before taking payment.",
      "The completed bill records the payment and reduces available stock at this store.",
      "With five left here and twelve at the other branch, the manager requests a transfer of three units.",
    ],
    examples: [
      "pos Till sale|erp SAP invoice",
      "pin Store A · 5|send Transfer 3",
      "stamp 10% offer|pos ₹1,800 paid",
      "cart 100 ordered|rupee Rebate due",
      "send Store B|pin Store A",
      "box 50 on record|target 49 counted",
    ],
  },
  "manufacturing-erp": {
    kind: "plant",
    heading: "From raw material to dispatch.",
    lead: "See how a production order connects material planning, assembly and inspection.",
    tabs: ["Plan", "Issue", "Build", "Inspect"],
    captions: [
      "Calculate parts from the bill of materials.",
      "Issue components to the production order.",
      "Compare the assembly with the parts list.",
      "Record quality checks before dispatch.",
    ],
    stepNames: ["Plan the assembly", "Issue components", "Fit the parts", "Inspect the unit"],
    stepDetails: [
      "A new order calls for 40 units. The bill of materials tells the planner which components are needed.",
      "The warehouse records the quantities issued, keeping each component tied to its production order.",
      "Record the parts fitted to the assembly so the production team can compare actual usage with the plan.",
      "Record the inspection result so accepted units can move to dispatch.",
    ],
    examples: [
      "layers Parts list|erp Job #1048",
      "box Low stock|cart Purchase order",
      "send Work issued|check Goods received",
      "layers 100 kg input|box 3 kg scrap",
      "rupee Labour + parts|target Unit cost",
      "stamp QC passed|send Dispatch",
    ],
  },
  "trading-erp": {
    kind: "chart",
    heading: "Check the margin before dispatch",
    lead: "Follow a steel order through stock reservation, purchase costing, freight and dispatch in SAP Business One.",
    tabs: ["Reserve", "Cost", "Freight", "Dispatch"],
    captions: [
      "Reserve three steel coils.",
      "Compare sales with purchase cost.",
      "Deduct the transport charge.",
      "Release the shipment.",
    ],
    stepNames: ["Reserve three coils", "Match the purchase", "Account for freight", "Release the order"],
    stepDetails: [
      "A customer orders three steel coils for ₹1,20,000. Reserve the coils against the sales order before promising dispatch.",
      "The three coils cost ₹98,000. Comparing that with the selling price leaves ₹22,000 before freight.",
      "Allocate ₹4,000 for freight. The remaining ₹18,000 represents 15% of the selling price.",
      "Release the coils against the order and link the invoice to the delivery. Finance can trace the margin back to the shipment.",
    ],
    examples: [
      "box 3 coils|stamp Reserved",
      "cart Purchase|rupee ₹98,000",
      "send ₹4,000 freight|trend 15% margin",
      "send Delivery|erp Invoice",
    ],
  },
  "wms-integration": {
    kind: "plant",
    heading: "Every scan has a destination.",
    lead: "Nexativ WMS keeps warehouse movements and SAP inventory aligned, from the receiving dock to the dispatch bay.",
    tabs: ["Receive", "Store", "Pick", "Ship"],
    captions: [
      "Scan incoming items against the order.",
      "Confirm the bin and batch.",
      "Validate quantities as you pick.",
      "Update SAP when the shipment leaves.",
    ],
    stepNames: ["Receive the cartons", "Assign bin B3", "Pick against the order", "Confirm dispatch"],
    stepDetails: [
      "A delivery arrives. Scan the supplier barcode and compare the quantity against the purchase order.",
      "Scan the destination bin so the next picker knows exactly where to go.",
      "Check the picked item against the order before sealing the carton.",
      "Confirm dispatch and update available stock in SAP Business One.",
    ],
    examples: [
      "erp SAP order|wms Pick list",
      "target Barcode|pin Bin B3",
      "layers Pick wave|send Dispatch",
      "stamp Oldest lot|box First pick",
      "box 48 counted|check 48 on record",
      "wms Warehouse A|send 3PL partner",
    ],
  },
  "power-bi": {
    kind: "chart",
    heading: "See what changed. Find out why.",
    lead: "Explore sales, margins and stock across branches with Nexativ BI connected to SAP Business One.",
    tabs: ["Sales", "Margins", "Stock", "Cash flow"],
    captions: [
      "Compare sales across locations.",
      "Find items with shrinking margins.",
      "Check stock by age and branch.",
      "Track collections and overdue balances.",
    ],
    stepNames: ["Compare sales", "Check margins", "Review ageing stock", "Follow up on cash"],
    stepDetails: [
      "Start with branch sales. Compare locations to find where revenue changed.",
      "Check product margins to see whether discounts affected the result.",
      "Look at stock age to identify items that have stopped moving.",
      "Review unpaid invoices alongside collections to plan the next follow-up.",
    ],
    examples: [
      "trend Sales|rupee Margin",
      "erp SAP data|trend Report",
      "box Stock age|target 90+ days",
      "erp Invoices|rupee Cash due",
      "loop Refresh|trend New totals",
      "users Branch lead|shield Local sales",
    ],
  },
  "sap-b1": {
    kind: "network",
    heading: "One order across every team.",
    lead: "See how SAP Business One carries a customer order through sales, inventory, fulfilment and finance.",
    tabs: ["Sales", "Inventory", "Delivery", "Finance"],
    captions: [
      "Confirm a sales order.",
      "Check available quantities.",
      "Record the goods leaving your warehouse.",
      "Post the invoice to the ledger.",
    ],
    stepNames: ["Record the order", "Reserve stock", "Post the delivery", "Raise the invoice"],
    stepDetails: [
      "Record the quantity and price the customer agreed to. The warehouse can now see the order.",
      "Compare available stock with committed quantities before promising a delivery date.",
      "Confirm what left the warehouse and keep the delivery linked to the order.",
      "Create the invoice from the delivery so finance can trace the balance back to the sale.",
    ],
    examples: [
      "users Sales team|erp Process map",
      "layers Test order|check Go live",
      "cart Purchase|stamp Approval",
      "layers Old records|erp SAP data",
      "erp Invoices|trend Sales report",
      "users Finance role|shield Access rules",
    ],
  },
  "nexativ-pos": {
    kind: "pos",
    heading: "Keep the queue moving.",
    lead: "Connect billing, promotions and stock to SAP Business One at every counter.",
    tabs: ["Scan", "Discount", "Collect", "Sync"],
    captions: [
      "Add items to the bill.",
      "Check eligible offers.",
      "Record the customer payment.",
      "Update SAP with the sale.",
    ],
    stepNames: ["Scan the headphones", "Apply 10% off", "Collect ₹1,800", "Update SAP"],
    stepDetails: [
      "Read the item barcode to retrieve the right product and price.",
      "Apply the active store promotion and show the customer their saving.",
      "Record the payment against the bill before the next customer arrives.",
      "Send the transaction to SAP Business One so stock and finance reflect the same sale.",
    ],
    examples: [
      "pos Bill #1048|erp SAP invoice",
      "target Scan item|pos Add to bill",
      "pin Store A|box 5 available",
      "stamp 10% offer|pos ₹1,800 paid",
      "box 24 expected|target 23 counted",
      "pos Till totals|trend Daily report",
    ],
  },
  "nexativ-ai": {
    kind: "chat",
    heading: "Ask your SAP data.",
    lead: "Check stock, look up orders and review approvals from the conversation you’re already in.",
    tabs: ["Ask", "Check", "Reply", "Act"],
    captions: [
      "Ask for available stock.",
      "Check access permissions.",
      "Review the answer by branch.",
      "Choose your next action.",
    ],
    stepNames: ["Ask about stock", "Check permissions", "Read the balance", "Compare branches"],
    stepDetails: [
      "A sales associate checks the Chennai store before promising a customer an item.",
      "The assistant checks which locations the signed-in employee can access.",
      "The result shows which branch has stock and how many units are available.",
      "Review the branch breakdown before directing the customer to a store.",
    ],
    examples: [
      "chat Stock check|box 24 units",
      "chat Overdue bills|erp 3 invoices",
      "loop Last order|cart New draft",
      "phone Request|stamp Approved",
      "users Sales role|shield Own branch",
      "chat WhatsApp|erp SAP reply",
    ],
  },
  "chatbot-development": {
    kind: "chat",
    heading: "Connect chat to SAP.",
    lead: "Bring order enquiries, stock checks and approvals into the channels your team uses.",
    tabs: ["Message", "Verify", "Query", "Reply"],
    captions: [
      "Receive a customer question.",
      "Verify the user’s access.",
      "Look up the authorised SAP record.",
      "Respond in the original channel.",
    ],
    stepNames: ["Receive a question", "Verify access", "Read SAP stock", "Reply in chat"],
    stepDetails: [
      "A customer asks about stock availability in a chat.",
      "Confirm the user can access the requested information before looking it up.",
      "Read the permitted quantity from SAP Business One for the selected location.",
      "Send the answer back in the conversation where the customer asked.",
    ],
    examples: [
      "chat Stock check|box 24 units",
      "phone Request|stamp Approved",
      "users User role|shield Access check",
    ],
  },
  "nexativ-app": {
    kind: "phone",
    heading: "Find the right size.",
    lead: "Check an item’s price, size and availability across branches from your phone.",
    tabs: ["Scan", "Price", "Size", "Stock"],
    captions: [
      "Scan the barcode.",
      "Check the current price.",
      "Choose the right size.",
      "Compare stock across branches.",
    ],
    stepNames: ["Identify the item", "Check the price", "Select the size", "Find nearby stock"],
    stepDetails: [
      "Scan the barcode to look up a shirt.",
      "Check its current price in SAP.",
      "Select the size and colour your customer wants.",
      "Find the closest branch with stock available.",
    ],
    examples: [
      "target Scan tag|rupee ₹2,000",
      "layers Navy|box Size M",
      "pin Chennai|box 8 available",
    ],
  },
  support: {
    kind: "chat",
    heading: "Get help with your SAP system",
    lead: "Open the client portal to submit a request or check a ticket. Follow a sample posting issue below.",
    tabs: ["Report", "Assign", "Resolve", "Confirm"],
    captions: [
      "Capture the posting error.",
      "Route the request to support.",
      "Test the corrected entry.",
      "Confirm the result.",
    ],
    stepNames: ["Report an issue", "Assign the ticket", "Test the correction", "Confirm the fix"],
    stepDetails: [
      "Note the SAP module, the action that failed and the exact error. Leave passwords and sensitive data out of the ticket.",
      "The support team reviews the posting issue and assigns the request to a consultant.",
      "The consultant checks the entry and tests the proposed correction before handing it back.",
      "Repeat the posting and confirm the result. Use the ticket history to follow up if the issue returns.",
    ],
    examples: [
      "support Issue|erp Ticket #1048",
      "erp Ticket #1048|check In review",
      "phone Contact|users Consultant",
    ],
  },
};

function buildSchematicSvg(kind: string): string {
  const line = (d: string, c = "#87defd", w = 2, cls = "") =>
    `<path class="${cls}" d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const box = (x: number, y: number, w: number, h: number, r = 8, fill = "#102e51") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#7fceff"/>`;
  const label = (x: number, y: number, t: string) =>
    `<text x="${x}" y="${y}" fill="#bce6ff" font-size="12" font-family="monospace" text-anchor="middle">${t}</text>`;
  const repeat = (n: number, fn: (i: number) => string) =>
    Array.from({ length: n }, (_, i) => fn(i)).join("");
  const shirt =
    "M194 43 Q240 76 286 43 L346 66 397 147 341 183 316 147 320 307 Q240 321 160 307 L164 147 139 183 83 147 134 66Z";
  const cube =
    '<path fill="#225693" d="M-35 -17 0 -36 35 -17V22L0 41 -35 22Z"/><path fill="#66cffa" d="M-35 -17 0 -36 35 -17 0 2Z"/><path fill="#3783c4" d="M0 2 35 -17V22L0 41Z"/>' +
    line("M-35 -17 0 -36 35 -17V22L0 41 -35 22Z M-35 -17 0 2 35 -17 M0 2V41", "#b2edff", 1.5) +
    line("M-17 -26 17 -8V5", "#ffaf67", 7);
  const barcode = repeat(34, (i) =>
    line(`M${174 + 4 * i} 143v56`, "#bceaff", (i % 3) + 1),
  );

  let art = "";
  if (kind === "shirt") {
    const pattern =
      `<path d="${shirt}" fill="url(#fabric)"/><path d="${shirt}" fill="url(#weave)"/>` +
      line(shirt, "#94e1ff", 2.4, "trace") +
      line("M188 46Q240 114 292 46M194 43Q240 101 286 43 M134 66Q174 98 164 147M346 66Q306 98 316 147 M90 137l56 36M390 137l-56 36 M160 296Q240 309 320 296 M262 129h37v39l-18 12-19-12Z", "#caf4ff", 1.8, "seam") +
      line("M158 330H322M160 325v10M320 325v10M62 44V308M56 44h12M56 308h12M240 18V327", "#6c9cc2", 1, "measure") +
      line("M280 145L357 91H442M166 236H92L44 200", "#ffb363", 1.4, "trace") +
      '<circle cx="280" cy="145" r="4" fill="#ffae5e"/><circle cx="166" cy="236" r="4" fill="#ffae5e"/>' +
      label(414, 81, "01") +
      label(35, 191, "02");
    art = `<g class="garment phase0">${pattern}</g>`;
    const panel =
      "M172 47Q240 109 308 47L329 60Q296 110 316 143L319 302Q240 315 161 302L164 143Q184 110 151 60Z";
    const sleeve = "M128 63L73 86 33 160 93 190 120 148Q148 116 128 63Z";
    const fabric = (d: string) =>
      `<path d="${d}" fill="url(#fabric)" stroke="#a2e7ff" stroke-width="2"/><path d="${d}" fill="url(#weave)"/>`;
    art += `<g class="garment phase1">${fabric(panel)}<g class="piece">${fabric(sleeve)}</g><g transform="translate(480 0) scale(-1 1)"><g class="piece">${fabric(sleeve)}</g></g>${line("M143 34V322M337 34V322", "#ffa05e", 2, "seam")}${label(85, 245, "01")}${label(240, 190, "02")}${label(395, 245, "03")}</g>`;
    art += `<g class="garment phase2">${pattern}${line("M160 293Q240 306 320 293 M164 147Q175 100 134 66M316 147Q303 98 346 66", "#ffb461", 4, "seam")}<g class="needle"><circle cx="164" cy="293" r="8" fill="#ff9635"/>${line("M164 293l24 -60", "#fff", 3)}</g></g>`;
    art += `<g class="garment phase3"><g transform="translate(240 170) scale(3.3)">${cube}</g><g transform="translate(106 52) scale(.34)">${fabric(shirt)}</g><g transform="translate(170 132) scale(.55)">${barcode}</g><circle cx="344" cy="250" r="34" fill="#ff9a47"/>${line("M329 249l11 12 20 -23", "#092035", 5)}</g>`;
  } else if (kind === "plant") {
    art =
      line("M34 237H443M34 272H443M78 272v43M405 272v43", "#7ecaff", 4) +
      repeat(12, (i) => `<circle cx="${46 + i * 35}" cy="255" r="11" fill="#0f3156" stroke="#78cbff"/>`) +
      line("M150 234V70H330V234 M161 234V82H319V234", "#699cc6", 4) +
      box(214, 71, 52, 38) +
      repeat(3, (i) => `<g transform="translate(${-30 + i * 167} 192)"><g class="belt">${cube}</g></g>`) +
      line("M190 210 228 109H252L290 210", "#ffa562", 2, "seam");
  } else if (kind === "pos" || kind === "phone") {
    art =
      box(133, 22, 214, 300, 22) +
      box(147, 43, 186, 249, 10, "#07192e") +
      label(240, 87, kind === "pos" ? "NEXATIV POS" : "NEXATIV APP") +
      line("M170 111H310M170 230H310M220 306H260") +
      barcode +
      label(240, 264, "ITEM   /   001") +
      line("M161 147H320", "#ff9848", 4, "laser");
  } else if (kind === "chart") {
    const heights = [76, 118, 98, 178, 122, 168, 148, 201, 184];
    art =
      repeat(5, (i) => line(`M45 ${58 + i * 55}H436`, "#33557a", 1)) +
      repeat(9, (i) => `<rect class="column" style="animation-delay:-${i * 0.31}s" x="${56 + i * 42}" y="${270 - heights[i]}" width="24" height="${heights[i]}" rx="4" fill="url(#fabric)"/>`) +
      line("M55 214 106 171 152 182 193 126 232 154 283 82 317 109 360 49 408 68", "#ffae64", 4, "trace") +
      label(240, 310, "ILLUSTRATIVE DATA");
  } else if (kind === "network") {
    art =
      repeat(6, (i) => `<g transform="rotate(${60 * i} 240 174)">${line("M240 174V56", "#73ceff", 2, "seam")}<g transform="translate(240 52) scale(.55) rotate(${-60 * i})">${cube}</g></g>`) +
      `<g transform="translate(240 174) scale(1.35)">${cube}</g>`;
  } else if (kind === "chat") {
    art =
      box(52, 48, 280, 65, 20) +
      label(192, 86, "Stock at the Chennai store?") +
      `<g class="reply">${box(139, 139, 280, 95, 20, "#195786")}${label(279, 180, "24 units available")}${label(279, 204, "Updated just now")}</g>` +
      label(240, 295, "EXAMPLE CONVERSATION");
  }
  return `<svg class="schematic" viewBox="0 0 480 350" aria-hidden="true"><defs><linearGradient id="fabric" x2=".85" y2="1"><stop stop-color="#98eeff"/><stop offset=".36" stop-color="#3389cf"/><stop offset="1" stop-color="#123361"/></linearGradient><pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#fff" opacity=".19"/></pattern></defs>${art}</svg>`;
}

type Props = {
  page: string;
  brief?: string;
  skipCinemaHero?: boolean;
  children: React.ReactNode;
};

export default function PublishSubpageShell({
  page,
  brief,
  skipCinemaHero = false,
  children,
}: Props) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const prevPage = document.body.dataset.page;
    document.body.dataset.page = page;
    document.body.classList.add("sub");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    const q = <T extends Element>(s: string, r: ParentNode = mainEl) =>
      r.querySelector<T>(s);
    const all = <T extends Element>(s: string, r: ParentNode = mainEl) =>
      Array.from(r.querySelectorAll<T>(s));

    const hero = q<HTMLElement>(".pg-hero");
    const firstBuild = mainEl.dataset.structureDone !== page;

    // 1. One-time structural enhancement matching cinema.js + company.js + suite.js
    if (firstBuild) {
      mainEl.dataset.structureDone = page;

      if (!skipCinemaHero) {
        const jData = JOURNEY_DETAILS[page];
        if (jData && hero) {
          const wrap = q<HTMLElement>(".wrap", hero);
          const oldGrid = wrap ? q<HTMLElement>(".pg-grid", wrap) : null;
          const intro = oldGrid?.firstElementChild || wrap;
          const h1 = q("h1", hero);
          const lead = q(".lead", hero);
          if (h1) h1.textContent = jData.heading;
          if (lead) lead.textContent = jData.lead;

          if (wrap && intro) {
            const grid = document.createElement("div");
            grid.className = "mx-grid";
            const left = document.createElement("div");
            left.append(...Array.from(intro.children));
            grid.append(left);
            const right = document.createElement("div");
            right.className = "mx-art";
            right.innerHTML =
              buildSchematicSvg(jData.kind) + '<div class="mx-caption"></div>';
            grid.append(right);
            oldGrid?.remove();
            wrap.prepend(grid);

            const rail = document.createElement("div");
            rail.className = "mx-rail";
            rail.innerHTML =
              jData.tabs
                .map(
                  (s, i) =>
                    `<button type="button"><small>0${i + 1}</small>${s}</button>`,
                )
                .join("") + '<button type="button" class="mx-toggle"></button>';
            grid.after(rail);

            (hero as unknown as { runStage?: (i: number) => void }).runStage = (
              i: number,
            ) => {
              const n = Math.max(0, i);
              right.dataset.phase = String(n);
              const cap = right.querySelector(".mx-caption");
              if (cap) cap.textContent = jData.captions[n];
              rail
                .querySelectorAll("button:not(.mx-toggle)")
                .forEach((btn, j) =>
                  btn.setAttribute("aria-pressed", String(j === n)),
                );
              hero.dispatchEvent(new CustomEvent("phasechange", { detail: n }));
            };
            (hero as unknown as { runStage?: (i: number) => void }).runStage?.(0);
            hero.classList.add("mx-hero");
            if (page.startsWith("nexativ-")) {
              hero.classList.add("product-stage");
              const logo = document.createElement("img");
              logo.className = "mx-brand";
              logo.alt = page.replace("-", " ");
              logo.src =
                "/assets/nexativ/" +
                (page === "nexativ-app" ? "nexativ-logo" : page) +
                "_on-dark.png";
              left.querySelector(".eyebrow")?.replaceWith(logo);
            }
            if (
              [
                "sap-b1",
                "power-bi",
                "wms-integration",
                "chatbot-development",
              ].includes(page)
            ) {
              hero.classList.add("service-stage");
            }

            // Build chapter-track journey wrapper
            const track = document.createElement("div");
            track.className = "chapter-track journey";
            hero.before(track);
            track.append(hero);

            const stats = q<HTMLElement>(".pstats", hero);
            if (stats) {
              const sec = document.createElement("div");
              sec.className = "journey-stats";
              track.after(sec);
              const note = stats.nextElementSibling;
              sec.append(stats);
              if (note?.matches("p.lead")) {
                note.classList.add("wrap");
                sec.append(note);
              }
              stats.classList.add("wrap");
            }

            const original = document.createElement("div");
            original.className = "initial-copy";
            original.append(...Array.from(left.children));
            left.append(original);
            const story = document.createElement("div");
            story.className = "stage-copy";
            left.classList.add("chapter-left");
            left.append(story);
            const more = document.createElement("button");
            more.type = "button";
            more.className = "journey-next";
            more.textContent = "Skip walkthrough ↓";
            rail.after(more);
          }

          // .mx-chapters enhancement
          const points = q<HTMLElement>(".pp-grid,.feat-grid,.cap-grid");
          if (points && points.parentElement) {
            const holder = points.parentElement;
            holder.classList.add("mx-chapters");
            if (!holder.querySelector(".sec-h")) {
              holder.insertAdjacentHTML(
                "afterbegin",
                '<div class="sec-h"><span class="eyebrow">Capabilities</span><h2>How your team uses it</h2></div>',
              );
            }
            const head = holder.querySelector(".sec-h");
            if (head) {
              head.insertAdjacentHTML("beforeend", '<div class="mx-index"></div>');
              const idxWrap = head.querySelector(".mx-index");
              Array.from(points.querySelectorAll("article")).forEach((a, i) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.textContent = String(i + 1).padStart(2, "0");
                const heading = a.querySelector("h3,h2")?.textContent || "";
                btn.setAttribute("aria-label", `${btn.textContent} ${heading}`);
                idxWrap?.append(btn);
              });
            }
          }
        } else if (hero) {
          // Non-journey pages (clients, about, careers, contact, products overview, case-studies, blog)
          if (q(".art-grid")) {
            const aside = q(".aside");
            if (aside) {
              const nav = document.createElement("nav");
              nav.className = "mx-outline";
              nav.setAttribute("aria-label", "Case study chapters");
              all(".prose h2").forEach((h, i) => {
                h.id = h.id || `chapter-${i}`;
                const link = document.createElement("a");
                link.href = `#${h.id}`;
                link.textContent = h.textContent;
                nav.append(link);
              });
              aside.prepend(nav);
            }
          }

          if (PANELS[page] && !hero.matches(".mx-hero")) {
            let grid = q<HTMLElement>(".pg-grid", hero);
            if (!grid) {
              grid = q<HTMLElement>(".wrap", hero)!;
              const col = document.createElement("div");
              col.append(...Array.from(grid.children));
              grid.append(col);
            }
            grid.classList.add("feature-spread");
            const el = document.createElement("div");
            el.className = "film-panel";
            PANELS[page].forEach(([icon, h, copy, href], i) => {
              const row = document.createElement(href ? "a" : "div");
              if (href) {
                (row as HTMLAnchorElement).href = href;
                if (href.startsWith("https://")) {
                  (row as HTMLAnchorElement).target = "_blank";
                  (row as HTMLAnchorElement).rel = "noopener noreferrer";
                }
              }
              row.className = "rowitem";
              row.style.setProperty("--delay", 0.18 + i * 0.22 + "s");
              row.innerHTML =
                `<svg aria-hidden="true"><use href="#i-${icon}"/></svg><div><strong></strong><small></small></div><i></i>` +
                (href ? "↗" : "");
              row.querySelector("strong")!.textContent = h;
              row.querySelector("small")!.textContent = copy;
              el.append(row);
            });
            grid.append(el);
          }

          if (page === "contact") {
            const box = q<HTMLElement>(".pg-grid > div", hero);
            if (box) {
              const leadEl = box.querySelector(".lead");
              if (leadEl) {
                leadEl.textContent =
                  "Tell us which part of your business you want to see in SAP. We’ll tailor the walkthrough to that task.";
              }
            }
          }
          if (page === "blog") {
            const leadEl = q(".lead", hero);
            if (leadEl) {
              leadEl.textContent =
                "Start with three checks to run before connecting a warehouse to SAP Business One.";
            }
          }
          if (page === "products") {
            const leadEl = q(".lead", hero);
            if (leadEl) {
              leadEl.textContent =
                "Connect checkout, warehouse operations, mobile stock checks, analytics and AI to SAP Business One.";
            }
          }
          if (
            page === "clients" ||
            page === "about" ||
            page === "case-studies"
          ) {
            const stats = q(".pstats", hero);
            if (stats) stats.classList.add("report-stats");
          }
        }
      }

      // Split headings & hero h1 words (one-time per mount DOM)
      let n = 0;
      all<HTMLElement>(".pg-hero h1").forEach((h) => {
        if (h.dataset.reelDone === "1") return;
        h.dataset.reelDone = "1";
        const label = (h.textContent || "").trim();
        h.setAttribute("aria-label", label);
        h.replaceChildren();
        for (const word of label.split(/\s+/)) {
          const span = document.createElement("span");
          span.className = "reel-word";
          span.setAttribute("aria-hidden", "true");
          span.style.setProperty("--d", n++ * 0.075 + "s");
          const i = document.createElement("i");
          i.textContent = word;
          span.append(i);
          h.append(span, " ");
        }
      });

      all<HTMLElement>(".split").forEach((el) => {
        if (el.dataset.splitDone === "1") return;
        el.dataset.splitDone = "1";
        let idx = 0;
        el.setAttribute(
          "aria-label",
          (el.textContent || "").replace(/\s+/g, " ").trim(),
        );
        const walk = (node: Node) => {
          Array.from(node.childNodes).forEach((c) => {
            if (c.nodeType === 3) {
              const f = document.createDocumentFragment();
              (c.textContent || "").split(/(\s+)/).forEach((t) => {
                if (!t) return;
                if (/^\s+$/.test(t)) {
                  f.appendChild(document.createTextNode(t));
                  return;
                }
                const w = document.createElement("span");
                w.className = "w";
                w.setAttribute("aria-hidden", "true");
                const s = document.createElement("span");
                s.style.setProperty("--i", String(idx++));
                s.textContent = t;
                w.appendChild(s);
                f.appendChild(w);
              });
              c.parentNode?.replaceChild(f, c);
            } else if (c.nodeType === 1) {
              walk(c);
            }
          });
        };
        walk(el);
      });
    }

    // 2. Mount idempotent listeners, observers, Three.js 3D scene, and scroll progress
    const progress = document.createElement("div");
    progress.className = "cin-progress";
    document.body.append(progress);
    cleanups.push(() => progress.remove());

    // Reveal & count-up observer (site.js)
    const countUp = (el: HTMLElement) => {
      const toStr = el.dataset.to || "0";
      const to = parseFloat(toStr);
      const dec = (toStr.split(".")[1] || "").length;
      if (reduced || Number.isNaN(to)) return;
      const t0 = performance.now();
      const d = 1500;
      const f = (t: number) => {
        const p = Math.min(1, (t - t0) / d);
        el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(dec);
        if (p < 1) requestAnimationFrame(f);
      };
      el.textContent = (0).toFixed(dec);
      requestAnimationFrame(f);
    };

    const ioRv = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          ioRv.unobserve(e.target);
          e.target
            .querySelectorAll<HTMLElement>(".count")
            .forEach(countUp);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );
    all(".rv,.split,.pstats,.res").forEach((el) => ioRv.observe(el));
    all<HTMLElement>("[data-stagger]").forEach((g) =>
      Array.from(g.children).forEach((c, i) => {
        c.classList.add("rv");
        (c as HTMLElement).style.transitionDelay = (i % 6) * 0.07 + "s";
        ioRv.observe(c);
      }),
    );
    cleanups.push(() => ioRv.disconnect());

    // Direction.js section entrance + cinema card perspective entrance
    if (!reduced) {
      const ioSec = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const section = e.target as HTMLElement;
            ioSec.unobserve(section);
            section.animate(
              [
                {
                  clipPath: "inset(0 3% 0 3% round 42px)",
                  transform: "translateY(44px)",
                },
                {
                  clipPath: "inset(0 0 0 0 round 0px)",
                  transform: "translateY(0px)",
                },
              ],
              { duration: 1180, easing: "cubic-bezier(.16,.84,.18,1)" },
            );
          }
        },
        { rootMargin: "0px 0px -3%" },
      );
      all(
        "main>section:not(.pg-hero,.film,.nx,.prob,.how),.prose .tbl-wrap,.prose blockquote",
      ).forEach((s) => ioSec.observe(s));
      cleanups.push(() => ioSec.disconnect());

      const ioCin = new IntersectionObserver((es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.animate(
            [
              {
                opacity: 0,
                transform: "perspective(1100px) translateY(34px) rotateX(-5deg)",
              },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 1050,
              delay: 80 * (Number(el.dataset.cin) || 0),
              easing: "cubic-bezier(.16,.78,.22,1)",
              fill: "backwards",
            },
          );
          ioCin.unobserve(el);
        });
      });
      all(
        ".adv-grid,.phil-grid,.lw-grid,.rel-grid,.cap-grid,.res-grid,.prose,.ct-list,.faq-list,.mods,.xsteps",
      ).forEach((g) =>
        Array.from(g.children).forEach((el, i) => {
          (el as HTMLElement).dataset.cin = String(i % 4);
          ioCin.observe(el);
        }),
      );
      cleanups.push(() => ioCin.disconnect());
    }

    // Hero progress + 3D pointer tilt + xsteps progress
    const chapters = all(".prose h2");
    const outlineLinks = all(".mx-outline a");
    const artEl = hero
      ? q<HTMLElement>(".mx-art,.film-panel,.kpi-row,.cform", hero)
      : null;
    const xstepsEls = all<HTMLElement>(".xsteps");
    let heroBusy = false;

    const renderScroll = () => {
      heroBusy = false;
      const y = window.scrollY;
      const h = window.innerHeight;
      progress.style.transform =
        "scaleX(" +
        Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - h)) +
        ")";
      if (!reduced && hero && artEl && !hero.matches(".mx-hero") && y < hero.offsetHeight && window.innerWidth > 940) {
        const amount = Math.min(1, y / h);
        artEl.style.translate = "0 " + -amount * 70 + "px";
        artEl.style.rotate = "y " + -amount * 12 + "deg";
      }
      if (chapters.length) {
        const cur =
          chapters.filter((el) => el.getBoundingClientRect().top < h * 0.5).length - 1;
        outlineLinks.forEach((l, i) => l.classList.toggle("reading", i === cur));
      }
      xstepsEls.forEach((s) => {
        const r = s.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (h * 0.8 - r.top) / (h * 0.55)));
        s.style.setProperty("--sp", reduced ? "1" : p.toFixed(3));
        const items = Array.from(s.querySelectorAll(".xstep"));
        items.forEach((it, i) =>
          it.classList.toggle("on", reduced || p >= i / (items.length - 1) - 0.02),
        );
      });
    };
    const onScrollHero = () => {
      if (!heroBusy) {
        heroBusy = true;
        requestAnimationFrame(renderScroll);
      }
    };
    window.addEventListener("scroll", onScrollHero, { passive: true });
    window.addEventListener("resize", renderScroll);
    renderScroll();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScrollHero);
      window.removeEventListener("resize", renderScroll);
    });

    if (
      hero &&
      artEl &&
      !reduced &&
      window.matchMedia("(pointer:fine)").matches
    ) {
      const onMove = (e: PointerEvent) => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        artEl.style.transform = `rotateX(${-y * 6}deg) rotateY(${x * 7}deg)`;
      };
      const onLeave = () => {
        artEl.style.transform = "";
      };
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
      });
    }

    // Journey pinned 4-stage runtime (cinema.js)
    const jData = JOURNEY_DETAILS[page];
    const track = q<HTMLElement>(".chapter-track.journey");
    if (jData && hero && track && !skipCinemaHero) {
      const original = q<HTMLElement>(".initial-copy", hero);
      const story = q<HTMLElement>(".stage-copy", hero);
      const buttons = all<HTMLButtonElement>(".mx-rail button:not(.mx-toggle)", track);
      const toggle = q<HTMLButtonElement>(".mx-toggle", track);
      const more = q<HTMLButtonElement>(".journey-next", track);

      const limit = (n: number) => Math.min(1, Math.max(0, n));
      let selected = -2;
      let frame = 0;
      let play = 0;
      let position = 0;
      let distance = 0;
      let manual = -1;
      let stopped = reduced;
      const progressStep = (i: number) => 0.2 + i * 0.226;

      const controls = () => {
        if (!toggle) return;
        toggle.textContent = play ? "Ⅱ" : "▶";
        toggle.setAttribute(
          "aria-label",
          play ? "Pause walkthrough" : "Play walkthrough",
        );
        hero.dispatchEvent(new CustomEvent("motionstate", { detail: stopped }));
      };
      const stop = () => {
        if (play) {
          play = 0;
          stopped = true;
          controls();
        }
      };
      const select = (i: number) => {
        if (selected === i) return;
        selected = i;
        manual = i;
        if (original) (original as unknown as { inert: boolean }).inert = i >= 0;
        if (story) (story as unknown as { inert: boolean }).inert = i < 0;
        if (story && i >= 0) {
          story.innerHTML = `<div class="kicker">Example workflow　/　0${i + 1}</div><h2></h2><p></p>`;
          story.querySelector("h2")!.textContent = jData.stepNames[i];
          story.querySelector("p")!.textContent = jData.stepDetails[i];
        }
        (hero as unknown as { runStage?: (idx: number) => void }).runStage?.(i);
        track.classList.toggle("reading-step", i >= 0);
      };
      const jump = (i: number) => {
        stop();
        manual = i;
        position = progressStep(i);
        if (distance) {
          window.scrollTo({
            top: window.scrollY + track.getBoundingClientRect().top + distance * progressStep(i),
            behavior: "instant",
          });
        }
        select(i);
      };

      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      const update = (now: number) => {
        frame = 0;
        const r = track!.getBoundingClientRect();
        if (play) {
          position = limit((now - play) / 21600);
          if (distance) {
            window.scrollTo({
              top: window.scrollY + r.top + distance * position,
              behavior: "instant",
            });
          }
          if (position >= 1) stop();
          else schedule();
        } else if (distance) {
          position = limit(-r.top / distance);
        }
        const idx =
          position < 0.105 ? -1 : Math.min(3, Math.floor((position - 0.105) / 0.222));
        if (distance || play) select(idx);
        else select(manual);
        const pct =
          distance || play ? position : manual < 0 ? 0 : progressStep(manual);
        hero!.dataset.travel = pct.toFixed(4);
        track!.style.setProperty("--journey", String(pct));
        buttons.forEach((btn, i) =>
          btn.style.setProperty("--part", String(limit((pct - 0.105 - i * 0.222) / 0.222))),
        );
        track!.classList.toggle("onscreen", r.bottom > 90 && r.top < window.innerHeight);
      }
      const size = () => {
        track.classList.remove("pinned");
        if (
          !reduced &&
          hero.offsetHeight <= window.innerHeight + 2 &&
          window.innerHeight >= 620
        ) {
          track.classList.add("pinned");
        }
        distance = Math.max(0, track.offsetHeight - hero.offsetHeight);
        schedule();
      };

      buttons.forEach((btn, i) => {
        btn.onclick = () => jump(i);
        btn.onkeydown = (e) => {
          if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
          e.preventDefault();
          const nxt = (i + (e.key === "ArrowRight" ? 1 : 3)) % 4;
          jump(nxt);
          buttons[nxt].focus({ preventScroll: true });
        };
      });
      if (more) {
        more.onclick = () => {
          stop();
          const dest = track.nextElementSibling as HTMLElement | null;
          if (!dest) return;
          dest.setAttribute("tabindex", "-1");
          dest.focus({ preventScroll: true });
          dest.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
        };
      }
      if (toggle) {
        if (reduced) toggle.hidden = true;
        toggle.onclick = () => {
          if (play) {
            stop();
            return;
          }
          stopped = false;
          if (position > 0.94) position = 0;
          play = performance.now() - position * 21600;
          controls();
          schedule();
        };
      }

      const evs = ["wheel", "touchstart", "keydown"] as const;
      evs.forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
      window.addEventListener("resize", size);
      window.addEventListener("scroll", schedule, { passive: true });
      controls();
      select(-1);
      size();
      document.fonts?.ready.then(size);

      cleanups.push(() => {
        if (frame) cancelAnimationFrame(frame);
        evs.forEach((ev) => window.removeEventListener(ev, stop));
        window.removeEventListener("resize", size);
        window.removeEventListener("scroll", schedule);
      });
    }

    // .mx-chapters live diagram runtime
    const panel = q<HTMLElement>(".mx-chapters");
    if (jData && panel && !skipCinemaHero) {
      const head = panel.querySelector<HTMLElement>(".sec-h");
      const items = Array.from(panel.querySelectorAll<HTMLElement>("article"));
      const keys = Array.from(panel.querySelectorAll<HTMLButtonElement>(".mx-index button"));
      let diagram = head?.querySelector<HTMLElement>(".transfer");
      if (head && !diagram) {
        diagram = document.createElement("div");
        diagram.className = "transfer";
        diagram.setAttribute("aria-hidden", "true");
        head.append(diagram);
      }
      const nodeHtml = (s: string) => {
        const i = s.indexOf(" ");
        return `<span><svg viewBox="0 0 24 24"><use href="#i-${s.slice(0, i)}"/></svg>${s.slice(i + 1)}</span>`;
      };
      let active = -1;
      let frame = 0;
      const activate = (n: number) => {
        if (active === n) return;
        active = n;
        items.forEach((el, i) => el.classList.toggle("current", i === n));
        keys.forEach((k, i) => {
          k.classList.toggle("current", i === n);
          k.setAttribute("aria-current", String(i === n));
        });
        const ex = jData.examples[n] || jData.examples[0];
        if (diagram && ex) {
          const [a, b] = ex.split("|");
          const path =
            page === "power-bi"
              ? [
                  "M0 41L25 19 50 29 76 11 100 16 130 4",
                  "M0 42H21V33H58V18H96V6H130",
                  "M0 5L32 15 65 31 98 36 130 42",
                  "M0 20L25 38 62 13 86 33 130 9",
                  "M0 38L30 33 60 32 60 17 100 16 130 6",
                  "M0 33L30 24 60 35 100 12 130 7",
                ][n] || "M0 24H130"
              : "M0 24H26C46 24 38 7 59 7H73C94 7 84 24 106 24H130";
          diagram.innerHTML = `${nodeHtml(a)}<svg class="signal" viewBox="0 0 130 48"><path d="${path}"/><path pathLength="1" d="${path}"/></svg>${nodeHtml(b)}<small>Example · 0${n + 1}</small>`;
        }
      };
      const sequences = all<HTMLElement>(
        ".xsteps,.mods,.adv-grid,.rel-grid,.res-grid,.cta-band",
      );
      const read = () => {
        frame = 0;
        const r = panel.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight && items.length) {
          const mid = window.scrollY + (window.innerHeight + 78) / 2;
          const n = items.findIndex((a) => {
            let bottom = a.offsetHeight;
            for (let el: HTMLElement | null = a; el; el = el.offsetParent as HTMLElement | null) {
              bottom += el.offsetTop;
            }
            return bottom > mid;
          });
          activate(n < 0 ? items.length - 1 : n);
        }
        if (!reduced) {
          for (const el of sequences) {
            const rect = el.getBoundingClientRect();
            if (rect.top > window.innerHeight || rect.bottom < 0) continue;
            el.style.setProperty(
              "--draw",
              String(
                Math.max(
                  0,
                  Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * 0.45)),
                ),
              ),
            );
          }
        }
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(read);
      };
      keys.forEach((key, i) => {
        key.onclick = () => {
          activate(i);
          items[i]?.scrollIntoView({
            block: "center",
            behavior: reduced ? "instant" : "smooth",
          });
        };
      });
      activate(0);
      read();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      cleanups.push(() => {
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      });
    }

    // Filters on case studies page (site.js + company.js counter & animate-in)
    all<HTMLElement>(".filters").forEach((f) => {
      const targetSel = f.dataset.for;
      const list = targetSel ? q(targetSel) : null;
      if (!list) return;
      const cards = Array.from(list.querySelectorAll<HTMLElement>("[data-cat]"));
      let totalEl = f.querySelector<HTMLElement>(".brief-total");
      if (!totalEl && cards.length) {
        totalEl = document.createElement("span");
        totalEl.className = "brief-total";
        f.append(totalEl);
      }
      const updateCount = (visibleCount: number) => {
        if (!totalEl) return;
        totalEl.textContent =
          visibleCount === cards.length
            ? `${cards.length} projects`
            : `${visibleCount} of ${cards.length} projects`;
      };
      updateCount(cards.filter((c) => !c.classList.contains("hide")).length);
      const btns = Array.from(f.querySelectorAll<HTMLButtonElement>("button"));
      btns.forEach((b) => {
        b.onclick = () => {
          btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          const k = b.dataset.f || "all";
          let visible = 0;
          cards.forEach((c) => {
            const cats = (c.dataset.cat || "").split(" ");
            const hide = k !== "all" && !cats.includes(k);
            c.classList.toggle("hide", hide);
            if (!hide) {
              visible += 1;
              if (!reduced) {
                c.animate(
                  [
                    { opacity: 0.25, transform: "translateY(10px)" },
                    { opacity: 1, transform: "none" },
                  ],
                  { duration: 320, delay: Math.min(visible * 25, 180) },
                );
              }
            }
          });
          updateCount(visible);
        };
      });
    });

    // Mount Three.js 3D scene (depth.js)
    let cancelledDepth = false;
    let depthCleanup: (() => void) | undefined;
    if (hero && !skipCinemaHero) {
      ensureThree().then((THREE) => {
        if (cancelledDepth || !THREE || !hero) return;
        depthCleanup = mountSubpageDepthScene(page, hero, THREE);

        // If company.js brief metadata is present, attach brief-track & brief-control
        if (brief && hero.querySelector(".cin-object") && !mainEl.dataset.briefDone) {
          mainEl.dataset.briefDone = "1";
          const [list, ...copy] = JSON.parse(brief) as string[];
          const art = hero.querySelector<HTMLElement>(".cin-object");
          const wrap = hero.querySelector<HTMLElement>(".wrap");
          if (art && wrap) {
            const grid = hero.querySelector<HTMLElement>(".pg-grid");
            grid?.append(art);

            const more = document.createElement("section");
            more.className = "brief-more";
            const rows = document.createElement("div");
            rows.className = "wrap";
            more.append(rows);
            hero.after(more);
            hero.querySelectorAll(".pstats,.cin-breakdown").forEach((el) => rows.append(el));
            if (!rows.children.length) more.remove();

            const briefTrack = document.createElement("div");
            briefTrack.className = "brief-track";
            hero.before(briefTrack);
            briefTrack.append(hero);

            art.querySelector(".cin-label")?.remove();
            const strip = document.createElement("div");
            strip.className = "brief-control";
            strip.innerHTML =
              '<div class="brief-keys"></div><div class="brief-note"></div><a class="brief-skip"></a>';
            wrap.append(strip);

            const note = strip.querySelector(".brief-note")!;
            const skip = strip.querySelector<HTMLAnchorElement>(".brief-skip")!;
            const target =
              (page === "case-studies"
                ? q(".filters")
                : page === "contact"
                  ? q(".ct-grid")
                  : page === "clients"
                    ? q(".lw-grid")
                    : page === "about"
                      ? q(".story-grid")
                      : q(".art-grid")) || (briefTrack.nextElementSibling as HTMLElement);
            if (target && !target.id) target.id = "overview";
            skip.href = "#" + (target?.id || "overview");
            skip.textContent =
              ({
                "case-studies": "Browse all projects",
                clients: "See clients",
                about: "Our approach",
                contact: "Contact details",
              } as Record<string, string>)[page] || "Read the study";
            skip.append(" ↓");
            hero.querySelector(".story-link")?.remove();

            let cur = -1;
            let dist = 0;
            let bFrame = 0;
            const btns = list.split("|").map((s, i) => {
              const b = document.createElement("button");
              b.type = "button";
              b.innerHTML = `<small>0${i + 1}</small>${s}`;
              strip.querySelector(".brief-keys")!.append(b);
              b.onclick = () => {
                if (dist) {
                  window.scrollTo({
                    top:
                      window.scrollY +
                      briefTrack.getBoundingClientRect().top +
                      dist * [0, 0.5, 0.95][i],
                    behavior: "instant",
                  });
                }
                show(i);
              };
              return b;
            });

            const show = (i: number) => {
              if (i === cur) return;
              cur = i;
              btns.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
              note.textContent = copy[i] || "";
              if (!reduced) {
                note.animate(
                  [
                    { opacity: 0.3, transform: "translateY(6px)" },
                    { opacity: 1, transform: "none" },
                  ],
                  { duration: 370 },
                );
              }
              hero?.dispatchEvent(new CustomEvent("phasechange", { detail: i }));
              if (!dist) strip.style.setProperty("--travel", String((i + 1) / 3));
            }

            const readBrief = () => {
              bFrame = 0;
              if (!dist) return;
              const p = Math.min(1, Math.max(0, -briefTrack.getBoundingClientRect().top / dist));
              strip.style.setProperty("--travel", String(0.12 + 0.88 * p));
              show(p < 0.27 ? 0 : p < 0.71 ? 1 : 2);
            };
            const sizeBrief = () => {
              briefTrack.classList.remove("fixed-story");
              if (!reduced && hero.offsetHeight <= window.innerHeight + 1 && window.innerHeight >= 610) {
                briefTrack.classList.add("fixed-story");
              }
              dist = briefTrack.offsetHeight - hero.offsetHeight;
              readBrief();
            };

            const onBriefScroll = () => {
              if (!bFrame) bFrame = requestAnimationFrame(readBrief);
            };
            show(0);
            sizeBrief();
            window.addEventListener("scroll", onBriefScroll, { passive: true });
            window.addEventListener("resize", sizeBrief);
            document.fonts?.ready.then(sizeBrief);
            cleanups.push(() => {
              if (bFrame) cancelAnimationFrame(bFrame);
              window.removeEventListener("scroll", onBriefScroll);
              window.removeEventListener("resize", sizeBrief);
            });
          }
        }
      });
    }

    return () => {
      cancelledDepth = true;
      depthCleanup?.();
      cleanups.forEach((fn) => fn());
      if (prevPage) document.body.dataset.page = prevPage;
      else delete document.body.dataset.page;
      document.body.classList.remove("sub");
    };
  }, [page, brief, skipCinemaHero]);

  return (
    <>
      <Header />
      <main id="main" ref={mainRef} data-brief={brief}>
        {children}
      </main>
      <Footer />
    </>
  );
}
