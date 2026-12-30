import React from "react";
import "./OurSoftware.css";

const TOOLS_ORIGIN = "https://tools.dezoratechnologies.com";

const tools = [
  {
    name: "PDF Editor",
    category: "Documents",
    description:
      "Edit any PDF in your browser: add or change text, sign, add photos and draw. No upload to a server.",
    href: `${TOOLS_ORIGIN}/pdf-editor.html`,
  },
  {
    name: "PDF Tools",
    category: "Documents",
    description:
      "Compress a PDF to an exact size like 100 KB, convert JPG to PDF and PDF to JPG, merge and split PDFs.",
    href: `${TOOLS_ORIGIN}/sarkari-document-pdf.html`,
  },
  {
    name: "Exam Photo & Signature Resize",
    category: "Exam Forms",
    description:
      "Resize photo and signature to the exact KB and pixel size asked in government exam forms.",
    href: `${TOOLS_ORIGIN}/exam-photo-resize.html`,
  },
  {
    name: "QR Code Generator",
    category: "Business",
    description:
      "Create a custom QR code for any link: Google reviews, WhatsApp, UPI, Instagram and more, with your logo and colours.",
    href: `${TOOLS_ORIGIN}/google-review-qr.html`,
  },
  {
    name: "Image Converter",
    category: "Images",
    description:
      "Convert JPG, PNG and WebP images in bulk, resize them and download everything as a ZIP file.",
    href: `${TOOLS_ORIGIN}/image-converter.html`,
  },
  {
    name: "Passport Photo Print Sheet Maker",
    category: "Photos",
    description:
      "Make a print-ready sheet of passport size photos on A4 or 4x6 paper, ready to print at home or in a shop.",
    href: `${TOOLS_ORIGIN}/passport-photo-sheet.html`,
  },
  {
    name: "Typing Test",
    category: "Practice",
    description:
      "Check your typing speed and accuracy in English, Hindi and Punjabi with a 1, 2 or 5 minute typing test.",
    href: `${TOOLS_ORIGIN}/typing-test.html`,
  },
  {
    name: "Age Calculator",
    category: "Calculators",
    description:
      "Calculate your exact age in years, months and days, and check age eligibility for government exams.",
    href: `${TOOLS_ORIGIN}/age-calculator.html`,
  },
  {
    name: "Resume Builder",
    category: "Jobs",
    description:
      "Build a clean, professional resume for fresher jobs and download it as a PDF in minutes.",
    href: `${TOOLS_ORIGIN}/resume-builder.html`,
  },
  {
    name: "Quotation Maker",
    category: "Business",
    description:
      "Create a professional quotation or estimate with GST, discount and totals, and download it as a PDF.",
    href: `${TOOLS_ORIGIN}/quotation-maker.html`,
  },
  {
    name: "Background Remover",
    category: "Photos",
    description:
      "Remove the background from any photo and add colours, gradients, design backgrounds or a photo frame. Download a transparent PNG.",
    href: `${TOOLS_ORIGIN}/background-remover.html`,
  },
  {
    name: "Object Remover",
    category: "Photos",
    description:
      "Paint over any unwanted object or person in your photo and remove it, so the photo looks neat and clean.",
    href: `${TOOLS_ORIGIN}/object-remover.html`,
  },
  {
    name: "Local Business Growth Pack",
    category: "Business",
    description:
      "Make a digital visiting card, Google review QR standee, UPI payment QR standee, menu or price list PDF and WhatsApp order link for your shop.",
    href: `${TOOLS_ORIGIN}/local-business-growth-pack.html`,
  },
  {
    name: "Google Review and WhatsApp Follow-up",
    category: "Business",
    description:
      "Send Google review requests, one polite reminder and festival messages to your customers on WhatsApp, one at a time. Your customer list stays on your device.",
    href: `${TOOLS_ORIGIN}/review-whatsapp-followup.html`,
  },
  {
    name: "Institute Micro-Suite",
    category: "Education",
    description:
      "Upload one student list to make bulk certificates, print-ready ID card sheets and fee receipts for schools, coaching classes and institutes.",
    href: `${TOOLS_ORIGIN}/institute-micro-suite.html`,
  },
  {
    name: "Presentation Maker",
    category: "Presentations",
    description:
      "Type or speak your content and turn it into ready slides with themes, images, charts and fonts. Download as PPTX or PDF.",
    href: `${TOOLS_ORIGIN}/presentation-maker.html`,
  },
  {
    name: "Video Compressor",
    category: "Video",
    description:
      "Compress any video to your target size, like 3 MB, right in your browser. Your file never leaves your phone or computer.",
    href: `${TOOLS_ORIGIN}/video-compressor.html`,
  },
  {
    name: "Invoice Maker",
    category: "Business",
    description:
      "Make a GST invoice with CGST, SGST or IGST, discount and amount in words. Print or download as PDF, free.",
    href: `${TOOLS_ORIGIN}/invoice-maker.html`,
  },
  {
    name: "Marriage Biodata Maker",
    category: "Documents",
    description:
      "Create a neat marriage biodata with photo, family and contact details in ready templates. Print or download as PDF.",
    href: `${TOOLS_ORIGIN}/marriage-biodata-maker.html`,
  },
  {
    name: "ID Card Maker",
    category: "Documents",
    description:
      "Design front and back ID cards with photo and logo for school, office or institute. Download PNG or print.",
    href: `${TOOLS_ORIGIN}/id-card-maker.html`,
  },
  {
    name: "Digital Product Pack",
    category: "Business",
    description:
      "Get 115 ready WhatsApp messages for offers, festivals, reviews and payment reminders, plus a 30-day social media caption calendar. One-time price: ₹499.",
    href: `${TOOLS_ORIGIN}/digital-product-pack.html`,
    buttonLabel: "View the Pack",
  },
];

export default function OurSoftware() {
  return (
    <div className="dz-software-page">
      <section className="dz-software-hero">
        <div className="container">
          <p className="dz-software-kicker">Our Software</p>
          <h1>Online tools by Dezora</h1>
          <p>
            Simple tools we built for students, shops and offices. Most run
            free in your browser, work on mobile, and your files never leave
            your phone or computer.
          </p>
        </div>
      </section>
      <section className="dz-software-grid-section">
        <div className="container">
          <div className="dz-software-grid">
            {tools.map((tool) => (
              <article className="dz-software-card" key={tool.name}>
                <div className="dz-software-head">
                  <img
                    className="dz-software-img"
                    src={`${TOOLS_ORIGIN}/assets/tool-images/${tool.href.split("/").pop().replace(".html", ".webp")}?v=5`}
                    alt={`${tool.name} preview`}
                    width="800"
                    height="800"
                    loading="lazy"
                  />
                  <div>
                    <span className="dz-software-category">{tool.category}</span>
                    <h2>{tool.name}</h2>
                  </div>
                </div>
                <p>{tool.description}</p>
                <a
                  className="dz-software-button"
                  href={tool.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={
                    tool.buttonLabel
                      ? `View the ${tool.name} (opens in a new tab)`
                      : `Use the free ${tool.name} tool (opens in a new tab)`
                  }
                >
                  {tool.buttonLabel || "Use Free Tool"}{" "}
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
          <p className="dz-software-note">
            Need a tool or software built for your own business?{" "}
            <a href="/services/software">See our custom software service</a> or{" "}
            <a href="/contact#contact-form">talk to us</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
