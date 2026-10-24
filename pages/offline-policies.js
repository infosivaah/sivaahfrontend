import Head from "next/head";
import styles from "./OfflinePolicies.module.css";

const policies = [
  {
    id: "silver-exchange", number: "01", label: "EXCHANGE", title: "Silver Exchange Policy",
    intro: "Please read these terms carefully before availing the Silver Exchange offer.",
    blocks: [
      { title: "1.1 About the Offer", paragraphs: ["The Sivaah Silver Exchange Program lets you exchange your old 925 sterling silver jewellery for credit toward new jewellery from Sivaah. This is an exchange program only. It is not a cash buyback."] },
      { title: "1.2 How the Exchange Works", bullets: ["925 sterling silver contains 92.5% pure silver. You receive credit for this full pure silver content.", "For example, if you exchange 10 g of 925 silver jewellery, you receive credit for 9.25 g of pure silver.", "This credit can be used only toward the purchase of new jewellery from Sivaah.", "On your new purchase, you pay the making charges on the full weight of the new item, and the silver value of the balance weight not covered by your exchange credit.", "Applicable taxes (such as GST) are charged as per prevailing law."], example: "You exchange 10 g of jewellery (9.25 g credit) and purchase a new 10 g piece. You pay the making charges on 10 g, plus the silver value of the remaining 0.75 g, plus applicable taxes." },
      { title: "1.3 No Cash Refund", bullets: ["Exchange credit is not redeemable for cash under any circumstances.", "Credit cannot be transferred to another person.", "If the value of your new purchase is lower than your exchange credit, the unused credit will be carried forward for your next purchase."] },
      { title: "1.4 Eligible Items", bullets: ["Only 925 sterling silver jewellery purchased from Sivaah is eligible.", "Items must be in reasonable condition. Sivaah may decline items that are heavily damaged, melted or not genuine silver.", "Original invoice or proof of purchase is required."] },
      { title: "1.5 Purity Testing and Weight", bullets: ["All items submitted for exchange are tested using standard purity testing methods.", "Credit is calculated on the net silver weight and tested purity. If the tested purity is below 92.5%, credit is given proportionally.", "Stones, pearls, enamel, beads, threads, locks and other non-silver components are not included in the silver weight and are deducted before calculation.", "Sivaah's weighing and testing results are final."] },
      { title: "1.6 Silver Rate", bullets: ["The silver rate applied to the balance weight is the prevailing rate on the date of purchase.", "Making charges depend on the new item and may vary by design."] },
      { title: "1.7 Other Conditions", bullets: ["The offer maynot be combined with other discounts or promotions unless stated otherwise.", "Exchange applies only to selected products. Items such as coins, bars or special collections may be excluded.", "For online orders this program is not eligible.", "Once an exchange is completed, it cannot be reversed or cancelled."] },
      { title: "1.8 Right to Modify", paragraphs: ["Sivaah reserves the right to modify, suspend or withdraw this program or its terms at any time without prior notice."] },
    ],
  },
  {
    id: "plating-warranty", number: "02", label: "WARRANTY", title: "6 Month Plating Warranty",
    intro: "Every Sivaah piece comes with a 6 Month Plating Warranty. If the plating on your jewellery fades or wears off within 6 months from the date of purchase, we will replate it free of charge.",
    blocks: [
      { title: "2.1 What Is Covered", bullets: ["The warranty covers replating only.", "Your item will not be replaced or exchanged. The same piece will be replated and returned to you."] },
      { title: "2.2 Warranty Period", paragraphs: ["The 6 months are counted from the date of purchase shown on your invoice. Requests received after the 6 month period are handled under our Lifetime Plating Service (see Section 3)."] },
      { title: "2.3 How to Claim", ordered: ["Send or bring the item to Sivaah Outlet or Preffered Partner with the bill.", "Our team inspects the item and confirms the claim.", "The item is replated and returned to you within 15–20 working days of receipt."] },
      { title: "2.4 What Is Not Covered", lead: "The warranty does not apply to:", bullets: ["Physical damage such as dents, bends, breakage, scratches or deep abrasions.", "Damage from misuse, accidents or improper storage.", "Contact with perfume, deodorant, lotion, chlorine, salt water, sweat-heavy activities, harsh chemicals or cleaning agents.", "Items repaired, altered, polished or replated by anyone other than Sivaah.", "Loss or damage to stones, pearls, enamel or other non-silver components.", "Items without a valid invoice or proof of purchase.", "Items bought at clearance or under offers that specifically exclude the warranty."] },
      { title: "2.5 Other Terms", bullets: ["The warranty is for the original purchaser and is not transferable.", "Replating may cause a very slight variation in shade or finish compared with the original.", "Sivaah's decision on whether a claim is valid is final."] },
    ],
  },
  {
    id: "lifetime-plating", number: "03", label: "LIFETIME SERVICE", title: "Lifetime Plating Service",
    intro: "Sivaah offers a Lifetime Plating Service on jewellery purchased from us. Even after your 6 Month Plating Warranty ends, you can send your piece back to be replated at any time, for as long as you own it.",
    blocks: [
      { title: "3.1 About the Service", paragraphs: ["Sivaah offers a Lifetime Plating Service on jewellery purchased from us. Even after your 6 Month Plating Warranty ends, you can send your piece back to be replated at any time, for as long as you own it."] },
      { title: "3.2 Charges", bullets: ["₹199 per piece for replating.", "Charges are per item. A pair of earrings is charged as one piece.", "Shipping charges are extra if applicable.", "Applicable taxes, if any, are additional."] },
      { title: "3.3 How It Works", ordered: ["Send or bring the item to our outlet or preffered partner and pay the replating charge.", "The item is cleaned, replated and returned to you within 15–20 working days of receipt."] },
      { title: "3.4 Conditions", bullets: ["The service is for jewellery purchased from Sivaah. Proof of purchase may be requested.", "Replating restores the finish only. It does not repair breakage, bends or missing stones.", "Sivaah may decline items that are severely damaged or cannot be safely replated.", "Stones, pearls, enamel and other delicate parts may need to be protected or may be affected during the process. Sivaah is not responsible for pre-existing damage.", "Replating may cause a very slight variation in shade or finish.", "Charges may be revised in future. The rate applicable on the date of your request will apply."] },
    ],
  },
];

const care = [
  "Remove jewellery before bathing, swimming, exercising or sleeping.",
  "Apply perfume, creams and hair products before wearing jewellery.",
  "Wipe with a soft dry cloth after use.",
  "Store in an airtight pouch or box, away from moisture.",
];

function PolicyBlock({ block }) {
  return <div className={styles.block}>
    <h3>{block.title}</h3>
    {block.lead && <p>{block.lead}</p>}
    {block.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
    {block.bullets && <ul>{block.bullets.map((item, i) => <li key={i}>{item}</li>)}</ul>}
    {block.ordered && <ol>{block.ordered.map((item, i) => <li key={i}>{item}</li>)}</ol>}
    {block.example && <div className={styles.example}><span>EXAMPLE</span><p>{block.example}</p></div>}
  </div>;
}

export default function OfflinePoliciesPage() {
  return <>
    <Head>
      <title>Offline Purchase Policies | SIVAAH</title>
      <meta name="description" content="SIVAAH offline purchase policies for silver exchange, plating warranty, lifetime plating service and jewellery care." />
    </Head>
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>SIVAAH · CUSTOMER CARE</p>
        <h1>Offline Purchase <em>Policies</em></h1>
        <p className={styles.intro}>Please review the terms for eligible services available through Sivaah outlets and preferred partners.</p>
        <span className={styles.rule} />
      </header>
      <nav className={styles.contents} aria-label="Jump to a policy">
        <p className={styles.contentsLabel}>EXPLORE OUR POLICIES</p>
        <div className={styles.policyCards}>
          {policies.map(p => <a className={styles.policyCard} href={`#${p.id}`} key={p.id}>
            <span className={styles.cardCircle}><span>{p.number}</span><span className={styles.cardArrow} aria-hidden="true">↗</span></span>
            <span className={styles.cardTitle}>{p.title}</span>
            <span className={styles.cardHint}>Read policy</span>
          </a>)}
          <a className={styles.policyCard} href="#jewellery-care">
            <span className={styles.cardCircle}><span>04</span><span className={styles.cardArrow} aria-hidden="true">↗</span></span>
            <span className={styles.cardTitle}>Caring for Your Sivaah Jewellery</span>
            <span className={styles.cardHint}>Read care guide</span>
          </a>
        </div>
      </nav>
      <div className={styles.content}>
        {policies.map(p => <section id={p.id} className={styles.section} key={p.id}>
          <div className={styles.sectionHeading}><span className={styles.sectionLabel}>{p.number} / {p.label}</span><h2>{p.title}</h2><p>{p.intro}</p></div>
          {p.blocks.map(b => <PolicyBlock key={b.title} block={b} />)}
        </section>)}
        <section id="jewellery-care" className={styles.section}>
          <div className={styles.sectionHeading}><span className={styles.sectionLabel}>04 / CARE GUIDE</span><h2>Caring for Your Sivaah Jewellery</h2><p>To make your plating last longer:</p></div>
          <ul className={styles.careList}>{care.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
      <aside className={styles.contact}>
        <span className={styles.sectionLabel}>WE'RE HERE TO HELP</span>
        <h2>Questions about your purchase?</h2>
        <p>For questions about any of these policies, contact Sivaah at</p>
        <a href="mailto:infosivaah@gmail.com">infosivaah@gmail.com</a>
      </aside>
      <p className={styles.disclaimer}>Sivaah reserves the right to modify these policies at any time without prior notice.</p>
    </main>
  </>;
}
