import Planner from "../components/Planner.jsx";

export default function Quote() {
  return (
    <>
      <section className="page-head page-head-tight">
        <div className="wrap">
          <h1 className="display">Plan your cameras</h1>
          <p className="lede">Tap the places on the plan, choose your picture quality and get your quotation.</p>
        </div>
      </section>
      <section className="section section-tight">
        <div className="wrap">
          <Planner />
        </div>
      </section>
    </>
  );
}
