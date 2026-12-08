
import PDFDocument from "pdfkit";
import { fileURLToPath } from "url";

const LOGO_PATH = fileURLToPath(
  new URL("./assets/logo.png", import.meta.url)
);

const AMBER = "#F5A400";
const BLACK = "#171717";
const GREY = "#666666";
const LIGHT_GREY = "#F5F6F7";
const BORDER = "#D5D9DE";

const money = (n, cur) =>
  `${cur} ${Number(n).toLocaleString("en-KE")}`;

export function makePdf(q) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 40,
    });

    const chunks = [];

    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const pageWidth = doc.page.width;
    const pageHeight = doc.page.height;
    const left = 40;
    const right = pageWidth - 40;
    const W = right - left;

    // ==========================================
    // HEADER - WHITE BACKGROUND
    // ==========================================

    // Full-colour logo
    doc.image(LOGO_PATH, left, 17, {
      fit: [165, 58],
      align: "left",
      valign: "center",
    });

    doc.fillColor(GREY)
      .font("Helvetica")
      .fontSize(9)
      .text("A product of Invata Engineering", left, 77);

    // Quotation details on the right
    doc.fillColor(BLACK)
      .font("Helvetica-Bold")
      .fontSize(17)
      .text("QUOTATION", 350, 24, {
        width: 205,
        align: "right",
      });

    doc.fillColor(AMBER)
      .font("Helvetica-Bold")
      .fontSize(11)
      .text(q.ref, 350, 48, {
        width: 205,
        align: "right",
      });

    doc.fillColor(GREY)
      .font("Helvetica")
      .fontSize(9)
      .text(
        new Date(q.createdAt || Date.now()).toLocaleDateString("en-KE"),
        350,
        66,
        {
          width: 205,
          align: "right",
        }
      );

    // Amber divider - only header accent
    doc.moveTo(40, 100)
      .lineTo(right, 100)
      .lineWidth(2.5)
      .strokeColor(AMBER)
      .stroke();

    // ==========================================
    // CUSTOMER & SYSTEM DETAILS
    // ==========================================

    let y = 124;

    // Section heading
    doc.fillColor(GREY)
      .font("Helvetica-Bold")
      .fontSize(8)
      .text("CUSTOMER DETAILS", left, y);

    doc.fillColor(GREY)
      .font("Helvetica-Bold")
      .fontSize(8)
      .text("SYSTEM SPECIFICATION", 330, y);

    y += 17;

    // Customer name
    doc.fillColor(BLACK)
      .font("Helvetica-Bold")
      .fontSize(13)
      .text(q.customerName || "Customer", left, y, {
        width: 250,
      });

    // System specification
    doc.fillColor(BLACK)
      .font("Helvetica-Bold")
      .fontSize(10)
      .text(
        `${q.totalCameras} Cameras`,
        330,
        y + 2,
        { width: 225 }
      );

    y += 21;

    doc.fillColor(GREY)
      .font("Helvetica")
      .fontSize(9)
      .text(q.phone || "Not provided", left, y);

    doc.text(
      q.quality === "hd" ? "5MP Ultra HD" : "2MP Full HD",
      330,
      y,
      { width: 225 }
    );

    // ==========================================
    // AREAS COVERED
    // ==========================================

    y += 30;

    doc.moveTo(left, y)
      .lineTo(right, y)
      .lineWidth(0.6)
      .strokeColor(BORDER)
      .stroke();

    y += 15;

    doc.fillColor(GREY)
      .font("Helvetica-Bold")
      .fontSize(8)
      .text("AREAS COVERED", left, y);

    y += 14;

    const areaText = (q.areas || [])
      .map((a) => `${a.name} (${a.location})`)
      .join("   |   ");

    doc.fillColor(BLACK)
      .font("Helvetica")
      .fontSize(9.5)
      .text(areaText || "Not specified", left, y, {
        width: W,
        lineGap: 3,
      });

    y = doc.y + 22;

    // ==========================================
    // EQUIPMENT TABLE
    // ==========================================

    const tableX = left;
    const tableWidth = W;
    const headerHeight = 30;

    // Column boundaries
    const col = {
      item: 40,
      qty: 310,
      unit: 365,
      total: 455,
      end: 555,
    };

    const tableStartY = y;

    // Header background
    doc.rect(tableX, y, tableWidth, headerHeight)
      .fill(BLACK);

    doc.fillColor("#FFFFFF")
      .font("Helvetica-Bold")
      .fontSize(8);

    doc.text("DESCRIPTION", col.item + 10, y + 11);
    doc.text("QTY", col.qty, y + 11, {
      width: 55,
      align: "center",
    });
    doc.text("UNIT PRICE", col.unit + 5, y + 11, {
      width: 80,
      align: "right",
    });
    doc.text("AMOUNT", col.total + 5, y + 11, {
      width: 90,
      align: "right",
    });

    y += headerHeight;

    // Table body
    (q.items || []).forEach((it, i) => {
      doc.font("Helvetica").fontSize(9);

      const itemHeight = doc.heightOfString(
        it.name || "",
        { width: 245 }
      );

      const rowHeight = Math.max(34, itemHeight + 16);

      // Alternating backgrounds
      doc.rect(tableX, y, tableWidth, rowHeight)
        .fill(i % 2 === 0 ? LIGHT_GREY : "#FFFFFF");

      // Item description
      doc.fillColor(BLACK)
        .font("Helvetica")
        .fontSize(9);

      doc.text(it.name || "", col.item + 10, y + 9, {
        width: 250,
      });

      // Quantity
      doc.text(String(it.qty), col.qty, y + 10, {
        width: 55,
        align: "center",
      });

      // Unit price
      doc.text(
        Number(it.unitPrice).toLocaleString("en-KE"),
        col.unit + 5,
        y + 10,
        {
          width: 80,
          align: "right",
        }
      );

      // Total
      doc.text(
        Number(it.total).toLocaleString("en-KE"),
        col.total + 5,
        y + 10,
        {
          width: 90,
          align: "right",
        }
      );

      y += rowHeight;

      // Horizontal separator
      doc.moveTo(tableX, y)
        .lineTo(tableX + tableWidth, y)
        .lineWidth(0.6)
        .strokeColor(BORDER)
        .stroke();
    });

    const tableEndY = y;

    // Outer border
    doc.rect(
      tableX,
      tableStartY,
      tableWidth,
      tableEndY - tableStartY
    )
      .lineWidth(0.9)
      .strokeColor("#AEB4BB")
      .stroke();

    // Vertical separators
    [col.qty, col.unit, col.total].forEach((x) => {
      doc.moveTo(x, tableStartY)
        .lineTo(x, tableEndY)
        .lineWidth(0.6)
        .strokeColor(BORDER)
        .stroke();
    });

    // ==========================================
    // EQUIPMENT TOTAL
    // ==========================================

    y += 18;

    const totalX = 300;
    const totalWidth = W - 260;
    const totalHeight = 48;

    doc.roundedRect(totalX, y, totalWidth, totalHeight, 4)
      .fill(AMBER);

    doc.fillColor(BLACK)
      .font("Helvetica-Bold")
      .fontSize(9)
      .text("TOTAL EQUIPMENT COST", totalX + 12, y + 9);

    doc.font("Helvetica-Bold")
      .fontSize(15)
      .text(
        money(q.subtotal, q.currency),
        totalX + 12,
        y + 23,
        {
          width: totalWidth - 24,
          align: "right",
        }
      );

    y += totalHeight + 25;

    // ==========================================
    // IMPORTANT NOTES
    // ==========================================

    doc.moveTo(left, y)
      .lineTo(right, y)
      .lineWidth(0.6)
      .strokeColor(BORDER)
      .stroke();

    y += 15;

    doc.fillColor(BLACK)
      .font("Helvetica-Bold")
      .fontSize(10)
      .text("IMPORTANT INFORMATION", left, y);

    y += 17;

    const notes = [
      "This quotation covers equipment only. Installation is charged separately based on your location and site requirements.",
      "Prices are valid for 14 days from the quotation date and may change depending on market rates.",
      `To book a technician, return to CCTV Poa and provide quotation number ${q.ref}.`,
    ];

    notes.forEach((note, i) => {
      doc.fillColor(AMBER)
        .font("Helvetica-Bold")
        .fontSize(8)
        .text(`${i + 1}.`, left, y);

      doc.fillColor(GREY)
        .font("Helvetica")
        .fontSize(8.5)
        .text(note, left + 16, y, {
          width: W - 16,
          lineGap: 2,
        });

      y = doc.y + 7;
    });

    // ==========================================
    // FOOTER
    // ==========================================

    const footerY = 785;

    doc.moveTo(left, footerY - 12)
      .lineTo(right, footerY - 12)
      .lineWidth(0.6)
      .strokeColor(BORDER)
      .stroke();

    doc.fillColor(BLACK)
      .font("Helvetica-Bold")
      .fontSize(8)
      .text("CCTV Poa | Every corner covered.", left, footerY, {
        align: "center",
        width: W,
      });

    doc.fillColor(GREY)
      .font("Helvetica")
      .fontSize(7.5)
      .text(
        "A product of Invata Engineering | CCTV & Solar Solutions",
        left,
        footerY + 13,
        {
          align: "center",
          width: W,
        }
      );

    doc.end();
  });
}
