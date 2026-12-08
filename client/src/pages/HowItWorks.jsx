import { Link } from "react-router-dom";

const steps = [
  ["Pick your places", "Open the quote page and tap the gate, the rooms and the outside areas you want to watch. Add more than one camera where an area is big. Choose Full HD or Ultra HD."],
  ["See your price", "The cameras, recorder, hard disk, cables and power supplies appear with a total that updates as you tap. Enter your name and phone number to get the quotation."],
  ["Download your PDF", "You get an itemised PDF with a quotation number. We keep a copy, so you can lose the file and still ask us about it."],
  ["Request a technician", "Tell us your town and estate. A technician near you calls to confirm the visit. They price the installation based on your location and what they see on site."],
  ["Installation", "The technician fits the cameras, runs the cables, sets up the recorder and shows you how to watch your recordings."],
];

const faqs = [
  ["Is the price final?", "The quotation is for equipment, and it is valid for 14 days. Installation is priced separately by the technician, because it depends on your location and the site."],
  ["Why do you ask for my phone number?", "So the technician can call you, and so we can find your quotation if you contact us. We do not need anything else to give you a price."],
  ["How many cameras can I quote for?", "Up to 16 cameras on one quotation. For a bigger site, send us a message and we prepare a custom quote."],
  ["How long are recordings kept?", "We size the hard disk for about two weeks of footage. A bigger disk keeps recordings longer."],
  ["Can I change my quotation?", "Yes. Make a new one with the changes. Each quotation gets its own number."],
  ["Can my cameras run on solar?", "Yes. Invata Engineering installs solar systems too. Mention it when you request a technician and they will advise you."],
];

export default function HowItWorks() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1 className="display">From “how much?” to a technician at your gate</h1>
          <p className="lede">Five steps. The first three take about a minute and you do them on this site.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="step-n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h2 className="h-md">{t}</h2>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link to="/quote" className="btn btn-amber btn-big">Start with step one</Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap two two-light">
          <div>
            <h2 className="h-lg">What you pay for on this site</h2>
            <p className="lede">The equipment: cameras, recorder, hard disk, cables and power supplies. It is on your PDF, line by line.</p>
          </div>
          <div>
            <h2 className="h-lg">What the technician charges</h2>
            <p className="lede">The installation. It depends on how far the technician travels and how much work your property needs, so they quote it for your location.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap faq-wrap">
          <h2 className="h-lg">Questions people ask</h2>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
