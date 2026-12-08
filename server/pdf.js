import PDFDocument from "pdfkit";

const AMBER = "#F5A400";
const BLACK = "#0A0A0A";
const GREY = "#666666";
const money = (n, cur) => `${cur} ${Number(n).toLocaleString("en-KE")}`;

export function makePdf(q) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: "A4", margin: 40 });
    const chunks = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const W = doc.page.width - 80;

    // Header band
    doc.rect(0, 0, doc.page.width, 90).fill(BLACK);
    doc.fillColor("#fff").font("Helvetica-Bold").fontSize(24).text("CCTV Poa", 40, 28);
    doc.fillColor(AMBER).fontSize(10).text("by Invata Engineering", 40, 58);
    doc.fillColor("#fff").font("Helvetica").fontSize(10)
      .text("QUOTATION", 0, 30, { align: "right", width: doc.page.width - 40 })
      .text(q.ref, 0, 46, { align: "right", width: doc.page.width - 40 })
      .text(new Date(q.createdAt || Date.now()).toLocaleDateString("en-KE"), 0, 62, {
        align: "right", width: doc.page.width - 40,
      });
    doc.rect(0, 90, doc.page.width, 4).fill(AMBER);

    // Customer
    let y = 120;
    doc.fillColor(GREY).font("Helvetica").fontSize(9).text("PREPARED FOR", 40, y);
    doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(13).text(q.customerName, 40, y + 14);
    doc.font("Helvetica").fontSize(10).fillColor(GREY).text(q.phone, 40, y + 32);
    doc.fillColor(GREY).fontSize(9).text("SYSTEM", 300, y);
    doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(11)
      .text(`${q.totalCameras} camera${q.totalCameras > 1 ? "s" : ""}, ${q.quality === "hd" ? "5MP Ultra HD" : "2MP Full HD"}`, 300, y + 14);

    // Areas
    y += 66;
    doc.fillColor(GREY).font("Helvetica").fontSize(9).text("AREAS COVERED", 40, y);
    y += 14;
    doc.fillColor(BLACK).font("Helvetica").fontSize(10);
    const areaText = q.areas.map((a) => `${a.name} (${a.location})`).join("   |   ");
    doc.text(areaText, 40, y, { width: W });
    y = doc.y + 16;

    // Table header
    const cols = { item: 40, qty: 330, unit: 380, total: 465 };
    doc.rect(40, y, W, 24).fill(BLACK);
    doc.fillColor("#fff").font("Helvetica-Bold").fontSize(9);
    doc.text("ITEM", cols.item + 8, y + 8);
    doc.text("QTY", cols.qty, y + 8);
    doc.text("UNIT", cols.unit, y + 8);
    doc.text("TOTAL", cols.total, y + 8);
    y += 24;

    doc.font("Helvetica").fontSize(9.5);
    q.items.forEach((it, i) => {
      if (i % 2 === 0) doc.rect(40, y, W, 30).fill("#F4F4F4");
      doc.fillColor(BLACK);
      doc.text(it.name, cols.item + 8, y + 5, { width: 275 });
      doc.text(String(it.qty), cols.qty, y + 10);
      doc.text(it.unitPrice.toLocaleString("en-KE"), cols.unit, y + 10);
      doc.text(it.total.toLocaleString("en-KE"), cols.total, y + 10);
      y += 30;
    });

    // Total
    y += 8;
    doc.rect(300, y, W - 260, 38).fill(AMBER);
    doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(10).text("EQUIPMENT TOTAL", 312, y + 8);
    doc.fontSize(15).text(money(q.subtotal, q.currency), 312, y + 20 - 2, { width: W - 284, align: "right" });
    y += 56;

    // Notes
    doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(10).text("Please note", 40, y);
    doc.font("Helvetica").fontSize(9).fillColor(GREY).text(
      [
        "1. This is an equipment estimate. Installation is charged by the technician according to your location and site.",
        "2. Prices are valid for 14 days from the date above and may change with market rates.",
        "3. To book a technician, return to CCTV Poa and use your quotation number " + q.ref + ".",
      ].join("\n"),
      40, y + 14, { width: W, lineGap: 3 }
    );

    doc.fontSize(8).fillColor(GREY).text("Invata Engineering | Solar solutions and CCTV installation", 40, 790, {
      align: "center", width: W,
    });

    doc.end();
  });
}
