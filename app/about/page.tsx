/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";

export const metadata: Metadata = {
  title: "About Techative Solutions | SAP Business One Team in Chennai",
  description:
    "Techative Solutions is a Chennai team of consultants and engineers who implement SAP Business One, build Nexativ integrations and support teams across India.",
  alternates: { canonical: "/about" },
};

const CLIENTS = [
  ["digi1-logo.png", "Digi1 Electronics", "Electronics Retail"],
  ["Nandilath.png", "Nandilath G-Mart", "Appliance Chain"],
  ["Malabar-Group-1.png", "Malabar Group", "Enterprise Retail"],
  ["Kitser.png", "Kitser", "Modular Kitchens"],
  ["Valli.png", "Valli", "Steel Manufacturing"],
  ["Angelform.png", "Angelform", "Apparel & Comfort"],
  ["IMRF.png", "IFMR", "Research Institute"],
  [
    "Giri-Trading-Agency-Private-Limited-Chennai.png",
    "Giri Trading Agency",
    "Speciality Trade",
  ],
  ["kwalitycoil-logo.png", "Kwality Coil", "Coil Manufacturing"],
  ["Within-Logo.png", "Within", "Consumer Goods"],
  ["Bondwell.png", "Bondwell", "Industrial Adhesives"],
  ["Megatrade.png", "Megatrade", "Trade & Distribution"],
  ["KCP.png", "KCP", "Engineering & Infra"],
  ["Naiduhall.png", "Naidu Hall", "Apparel & Retail"],
  ["Pai.png", "Pai International", "Consumer Durables"],
  ["Sathya.png", "Sathya", "Electronics & Home"],
  ["KICLLogo.png", "KICL", "Industrial Group"],
  ["A1-Steels-Logo.png", "A1 Steels", "Steel & Building"],
  ["krea.png", "Krea University", "Education & Campus"],
  [
    "Maharashtra-Electronics-Corporation.png",
    "Maharashtra Electronics Corporation",
    "Electronics Distribution",
  ],
  ["NRE-Electronics-_-Manjeri.png", "NRE Electronics", "Retail Electronics"],
  ["VSL-India.png", "VSL India", "Logistics & Trade"],
  ["Naachiyars.png", "Naachiyars", "Apparel Retail"],
  ["Patel-Retail.png", "Patel Retail", "Multi-Store Retail"],
  ["Kalinga.png", "Kalinga", "Consumer Brand"],
];

const ABOUT_BRIEF = JSON.stringify([
  "Discovery|Implementation|Support",
  "We follow one order with the people who enter, fulfil and invoice it.",
  "Consultants and engineers configure SAP Business One and test the order with your team.",
  "After launch, we help staff resolve posting errors, train new colleagues and adapt workflows.",
]);

export default function AboutPage() {
  return (
    <PublishSubpageShell page="about" brief={ABOUT_BRIEF}>
      <section className="pg-hero" aria-labelledby="h1">
        <div className="wrap">
          <div className="pg-grid solo">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <span aria-current="page">About</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">About Techative Solutions</span>
              <h1 id="h1">An ERP team based in Chennai</h1>
              <p className="lead rv d1">
                Techative Solutions is a Chennai team of consultants and
                engineers who implement SAP Business One, build Nexativ
                integrations and support teams across India.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  Schedule a strategy session{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
                <Link className="btn btn-ghost" href="/clients">
                  Our clients
                </Link>
              </div>
            </div>
          </div>

          <div className="pstats" style={{ ["--n" as string]: 4 }}>
            <div className="pstat">
              <b>
                <span className="count" data-to="30">
                  30
                </span>
                <span className="u">+</span>
              </b>
              <span>Clients across industries</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="1000">
                  1000
                </span>
                <span className="u">+</span>
              </b>
              <span>Live retail stores</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="15">
                  15
                </span>
                <span className="u">+</span>
              </b>
              <span>Years of excellence &amp; expertise</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="2000">
                  2000
                </span>
                <span className="u">+</span>
              </b>
              <span>SAP users every day</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s" aria-labelledby="our-h">
        <div className="wrap story-grid">
          <div>
            <div className="sec-h">
              <span className="eyebrow rv">Our story</span>
              <h2 className="split" id="our-h">
                How we plan an SAP rollout
              </h2>
            </div>
          </div>
          <div className="prose rv">
            <p className="intro">
              Techative Solutions was founded with a straightforward belief:
              ERP systems should accelerate growth rather than slow daily
              operations down.
            </p>
            <p>
              Across retail, manufacturing, apparel and speciality trade, our
              team connects stores, warehouses and accounting into one clean SAP
              Business One source of truth.
            </p>
            <p>
              Every engagement combines deep functional consulting in SAP
              Business One with resilient WMS, POS and custom integration
              engineering. Out of that work came{" "}
              <Link className="link" href="/products">
                Nexativ
              </Link>
              , our own product family for SAP Business One.
            </p>
            <p>Techative is an Open Ecosystem Partner of SAP, India.</p>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="ph-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Philosophy</span>
            <h2 className="split" id="ph-h">
              How we adapt SAP to your business
            </h2>
            <p className="lead rv d1">
              We don’t just deploy software. We align store billing, warehouse
              scanning, costing and leadership visibility for measurable ROI.
            </p>
          </div>
          <div className="phil-grid" data-stagger="">
            <article className="phil">
              <span className="k">Tailored</span>
              <h3>Tailored, not templated</h3>
              <p>
                We design workflows and configurations that map to your unique
                processes, not the other way around.
              </p>
            </article>
            <article className="phil">
              <span className="k">Scalable</span>
              <h3>Scalable, not static</h3>
              <p>
                Solutions that grow with your business, from single-store setups
                to multi-location enterprise landscapes.
              </p>
            </article>
            <article className="phil">
              <span className="k">Collaborative</span>
              <h3>Collaborative, not transactional</h3>
              <p>
                We partner with your leadership and operations teams to ensure
                adoption and outcomes, not just deployments.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="pad-s" aria-labelledby="lw-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Clients</span>
            <h2 className="split" id="lw-h">
              30+ businesses run on SAP Business One with Techative
            </h2>
          </div>
          <div className="lw-grid" data-stagger="">
            {CLIENTS.map(([logo, name, sector]) => (
              <div className="lw" key={name}>
                <span className="lb">
                  <img
                    src={`/assets/clients/trim/${logo}`}
                    alt={`${name} logo`}
                    width={160}
                    height={80}
                    loading="lazy"
                  />
                </span>
                <b>{name}</b>
                <span>{sector}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pad-s" aria-labelledby="tq-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Client story</span>
            <h2 className="split" id="tq-h">
              In their own words
            </h2>
          </div>
          <figure className="tq rv">
            <span className="lgb">
              <img
                src="/assets/clients/trim/Naiduhall.png"
                alt="Naidu Hall Family Store logo"
                width={160}
                height={100}
                loading="lazy"
              />
            </span>
            <div>
              <blockquote>
                <p>
                  “Implementing SAP Business One HANA with Techative has been a
                  game-changer. Inventory visibility, financial processes, and
                  decision-making across our stores, warehouse, and back-office
                  have improved significantly.”
                </p>
              </blockquote>
              <figcaption>
                <b>Naidu Hall Family Store</b>
                <span>
                  Legacy apparel retailer &amp; manufacturer · 20 branches, 2
                  factories, 1 warehouse
                </span>
                <span className="ver">
                  <svg aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                  Verified SAP B1 client
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="pad-s" aria-labelledby="cta-h">
        <div className="wrap">
          <div className="cta-band rv">
            <div>
              <h2 id="cta-h">Schedule a strategy session</h2>
              <p>
                Choose a task your team handles every day. We’ll walk through it
                together in SAP Business One.
              </p>
            </div>
            <div className="ctas">
              <Link className="btn btn-primary" href="/contact">
                Book a session{" "}
                <svg className="arr" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              <a className="btn btn-ghost" href="tel:+919788882076">
                <svg aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
                +91 97888 82076
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="brief-faq">
        <div className="wrap">
          <h2>Common questions</h2>
          <div>
            <details>
              <summary>Where is Techative based?</summary>
              <div className="a">
                Techative Solutions is based in Alandur, Chennai, Tamil Nadu,
                and works with businesses across India.
              </div>
            </details>
            <details>
              <summary>What happens after SAP Business One goes live?</summary>
              <div className="a">
                Techative provides staff training, troubleshooting and
                integration support as business processes change.
              </div>
            </details>
          </div>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
