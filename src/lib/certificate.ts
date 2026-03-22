"use client"

import { jsPDF } from "jspdf"
import QRCode from "qrcode"

interface CertificateData {
  studentName: string
  eventName: string
  date: string
  certificateId: string
}

export const generateCertificate = async (data: CertificateData) => {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "px",
    format: [800, 600]
  })

  // 1. Background (Dark Theme)
  doc.setFillColor(20, 20, 20)
  doc.rect(0, 0, 800, 600, "F")

  // 2. Borders
  doc.setDrawColor(220, 38, 38) // Red-600
  doc.setLineWidth(10)
  doc.rect(20, 20, 760, 560)
  doc.setLineWidth(2)
  doc.rect(30, 30, 740, 540)

  // 3. Header
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(40)
  doc.setFont("helvetica", "bold")
  doc.text("ASPIREFEST 2026", 400, 100, { align: "center" })

  doc.setFontSize(20)
  doc.setTextColor(150, 150, 150)
  doc.text("CERTIFICATE OF EXCELLENCE", 400, 130, { align: "center" })

  // 4. Main Content
  doc.setFontSize(25)
  doc.setTextColor(255, 255, 255)
  doc.text("This is to certify that", 400, 220, { align: "center" })

  doc.setFontSize(45)
  doc.setTextColor(220, 38, 38) // Red-600
  doc.setFont("it", "bolditalic")
  doc.text(data.studentName.toUpperCase(), 400, 280, { align: "center" })

  doc.setFontSize(25)
  doc.setTextColor(255, 255, 255)
  doc.setFont("helvetica", "normal")
  doc.text("has successfully participated in", 400, 340, { align: "center" })

  doc.setFontSize(30)
  doc.setFont("helvetica", "bold")
  doc.text(data.eventName, 400, 390, { align: "center" })

  // 5. Footer Details
  doc.setFontSize(14)
  doc.setTextColor(150, 150, 150)
  doc.text(`DATE: ${data.date}`, 100, 500)
  doc.text(`CERTIFICATE ID: ${data.certificateId}`, 100, 520)

  // 6. QR Code Generation
  const qrData = `https://aspirefest.tech/verify/${data.certificateId}`
  const qrCodeUrl = await QRCode.toDataURL(qrData)
  doc.addImage(qrCodeUrl, "PNG", 600, 450, 80, 80)
  
  doc.setFontSize(10)
  doc.text("Scan to Verify", 640, 540, { align: "center" })

  // 7. Signature Placeholder
  doc.setDrawColor(255, 255, 255)
  doc.line(400, 500, 550, 500)
  doc.text("FEST COORDINATOR", 475, 515, { align: "center" })

  // Save the PDF
  doc.save(`Certificate_${data.studentName}_${data.eventName}.pdf`)
}
