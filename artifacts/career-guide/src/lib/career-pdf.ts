import { jsPDF } from "jspdf";
import type { Career } from "@/data";

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN_X = 18;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

type Color = [number, number, number];

const PRIMARY: Color = [194, 65, 12];
const ACCENT: Color = [180, 83, 9];
const TEXT: Color = [41, 30, 22];
const MUTED: Color = [120, 100, 88];
const RULE: Color = [220, 200, 180];

function setFill(doc: jsPDF, c: Color) {
  doc.setFillColor(c[0], c[1], c[2]);
}
function setText(doc: jsPDF, c: Color) {
  doc.setTextColor(c[0], c[1], c[2]);
}
function setDraw(doc: jsPDF, c: Color) {
  doc.setDrawColor(c[0], c[1], c[2]);
}

export function generateCareerGuidePdf(career: Career) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  let y = 0;

  setFill(doc, PRIMARY);
  doc.rect(0, 0, PAGE_WIDTH, 46, "F");

  setText(doc, [255, 255, 255]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("CAREER GUIDE", MARGIN_X, 16);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.text(career.name, MARGIN_X, 30);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const tagline = doc.splitTextToSize(career.description, CONTENT_WIDTH);
  doc.text(tagline, MARGIN_X, 38);

  y = 56;

  const ensureSpace = (needed: number) => {
    if (y + needed > PAGE_HEIGHT - 20) {
      addFooter(doc);
      doc.addPage();
      y = 22;
    }
  };

  const sectionTitle = (label: string) => {
    ensureSpace(14);
    setText(doc, PRIMARY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(label.toUpperCase(), MARGIN_X, y);
    y += 2;
    setDraw(doc, PRIMARY);
    doc.setLineWidth(0.6);
    doc.line(MARGIN_X, y, MARGIN_X + 30, y);
    y += 6;
  };

  const paragraph = (text: string) => {
    setText(doc, TEXT);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH);
    for (const line of lines) {
      ensureSpace(6);
      doc.text(line, MARGIN_X, y);
      y += 5.5;
    }
    y += 2;
  };

  const bulletList = (items: string[]) => {
    setText(doc, TEXT);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    for (const item of items) {
      const lines = doc.splitTextToSize(item, CONTENT_WIDTH - 6);
      ensureSpace(lines.length * 5.5 + 1);
      setFill(doc, ACCENT);
      doc.circle(MARGIN_X + 1.5, y - 1.3, 0.9, "F");
      setText(doc, TEXT);
      doc.text(lines, MARGIN_X + 6, y);
      y += lines.length * 5.5 + 1;
    }
    y += 2;
  };

  const labeledLine = (label: string, value: string) => {
    setText(doc, MUTED);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(label.toUpperCase(), MARGIN_X, y);
    y += 4;
    setText(doc, TEXT);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    const lines = doc.splitTextToSize(value, CONTENT_WIDTH);
    for (const line of lines) {
      ensureSpace(6);
      doc.text(line, MARGIN_X, y);
      y += 5.5;
    }
    y += 3;
  };

  const drawDivider = () => {
    ensureSpace(8);
    setDraw(doc, RULE);
    doc.setLineWidth(0.2);
    doc.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y);
    y += 6;
  };

  sectionTitle("Overview");
  paragraph(career.guide.overview);

  drawDivider();

  sectionTitle("KCSE Requirements");
  paragraph(career.requirements);

  sectionTitle("Recommended Subjects to Excel In");
  bulletList(career.guide.subjects);

  drawDivider();

  sectionTitle("A Day in the Life");
  paragraph(career.guide.dayInLife);

  sectionTitle("Skills You Will Need");
  bulletList(career.guide.skills);

  drawDivider();

  sectionTitle("Education Pathway");
  bulletList(career.guide.pathways);

  sectionTitle("Salary Expectations in Kenya");
  paragraph(career.guide.salary);

  drawDivider();

  sectionTitle("Where You Could Work");
  bulletList(career.guide.employers);

  sectionTitle("Study Tips");
  paragraph(career.studyTips);

  sectionTitle("Free Resources to Start Today");
  bulletList(career.guide.resources);

  drawDivider();

  ensureSpace(30);
  setFill(doc, [253, 240, 226]);
  doc.roundedRect(MARGIN_X, y, CONTENT_WIDTH, 24, 3, 3, "F");
  setText(doc, ACCENT);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Your Next Step", MARGIN_X + 5, y + 8);
  setText(doc, TEXT);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const next = doc.splitTextToSize(
    "Pick one resource above and start this week. Talk to someone already working in this field. Use the EduPath Africa app to find universities that match your grade and budget.",
    CONTENT_WIDTH - 10
  );
  doc.text(next, MARGIN_X + 5, y + 14);
  y += 30;

  addFooter(doc);

  const fileName = `${career.id}-career-guide.pdf`;
  doc.save(fileName);
}

function addFooter(doc: jsPDF) {
  const pageCount = doc.getNumberOfPages();
  const currentPage = doc.getCurrentPageInfo().pageNumber;
  setDraw(doc, RULE);
  doc.setLineWidth(0.2);
  doc.line(MARGIN_X, PAGE_HEIGHT - 14, PAGE_WIDTH - MARGIN_X, PAGE_HEIGHT - 14);
  setText(doc, MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("EduPath Africa  |  Built for African students", MARGIN_X, PAGE_HEIGHT - 8);
  doc.text(
    `Page ${currentPage} of ${pageCount}`,
    PAGE_WIDTH - MARGIN_X,
    PAGE_HEIGHT - 8,
    { align: "right" }
  );
}
