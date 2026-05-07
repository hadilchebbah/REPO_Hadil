const xlsx = require('xlsx')
const fs = require('fs')
const path = require('path')
const PDFDocument = require('pdfkit')

const dossier = path.join('uploads/rapports')

if (!fs.existsSync(dossier)) {
  fs.mkdirSync(dossier, { recursive: true })
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Draw a rounded rectangle (PDFKit doesn't have native roundRect in old versions)
 */
function roundedRect(doc, x, y, w, h, r, fillColor, strokeColor) {
  doc.save()
  if (fillColor) doc.fillColor(fillColor)
  if (strokeColor) doc.strokeColor(strokeColor)

  doc
    .moveTo(x + r, y)
    .lineTo(x + w - r, y)
    .quadraticCurveTo(x + w, y, x + w, y + r)
    .lineTo(x + w, y + h - r)
    .quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    .lineTo(x + r, y + h)
    .quadraticCurveTo(x, y + h, x, y + h - r)
    .lineTo(x, y + r)
    .quadraticCurveTo(x, y, x + r, y)
    .closePath()

  if (fillColor && strokeColor) {
    doc.fillAndStroke(fillColor, strokeColor)
  } else if (fillColor) {
    doc.fill(fillColor)
  } else if (strokeColor) {
    doc.stroke(strokeColor)
  }
  doc.restore()
}

/**
 * Draw a stat card (icon strip on left + value + label)
 */
function drawStatCard(doc, x, y, w, h, label, value, unit, accentColor) {
  // Card background
  roundedRect(doc, x, y, w, h, 8, '#FFFFFF', '#E2E8F0')

  // Left accent bar
  roundedRect(doc, x, y, 6, h, 4, accentColor, null)

  // Value
  doc
    .font('Helvetica-Bold')
    .fontSize(26)
    .fillColor(accentColor)
    .text(`${value}${unit}`, x + 18, y + 12, { width: w - 24, align: 'left' })

  // Label
  doc
    .font('Helvetica')
    .fontSize(10)
    .fillColor('#64748B')
    .text(label, x + 18, y + 44, { width: w - 24, align: 'left' })
}

function drawMiniBarChart(doc, x, y, w, h, admis, ajournes) {
  const maxVal = Math.max(admis, ajournes, 1)
  const barWidth = 52
  const gap = 28
  const chartBaseY = y + h - 30
  const chartTopY = y + 18
  const usableHeight = chartBaseY - chartTopY
  const bars = [
    { label: 'Admis', value: admis, color: '#22C55E' },
    { label: 'Ajournés', value: ajournes, color: '#F59E0B' },
  ]

  doc.font('Helvetica').fontSize(9).fillColor('#94A3B8')
  bars.forEach((bar, index) => {
    const barHeight = Math.max(6, (bar.value / maxVal) * usableHeight)
    const barX = x + 26 + index * (barWidth + gap)
    const barY = chartBaseY - barHeight

    doc.roundedRect(barX, barY, barWidth, barHeight, 5).fill(bar.color)
    doc.fillColor('#64748B').text(String(bar.value), barX, barY - 14, { width: barWidth, align: 'center' })
    doc.text(bar.label, barX - 10, chartBaseY + 2, { width: barWidth + 20, align: 'center' })
  })
}

function sanitizePdfText(value) {
  if (value === null || value === undefined) return ''

  let text = String(value)

  try {
    text = text.normalize('NFKC')
  } catch (error) {}

  return text
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
}

function formatPdfDate(value) {
  if (!value) return '—'

  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return sanitizePdfText(value) || '—'

  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${day}/${month}/${year} ${hours}:${minutes}`
}

// ─── Excel Export ─────────────────────────────────────────────────────────────

const exporterExcel = (donnees, nomFichier) => {
  const feuille = xlsx.utils.json_to_sheet(donnees)
  const classeur = xlsx.utils.book_new()
  xlsx.utils.book_append_sheet(classeur, feuille, 'Rapport')

  const cheminFichier = path.join('uploads/rapports', nomFichier + '.xlsx')
  xlsx.writeFile(classeur, cheminFichier)

  return cheminFichier
}

// ─── PDF Export (Historique prédictions) ─────────────────────────────────────

const exporterPDF = (donnees, nomFichier) => {
  return new Promise((resolve, reject) => {
    const cheminFichier = path.join('uploads/rapports', nomFichier + '.pdf')
    const doc = new PDFDocument()
    const stream = fs.createWriteStream(cheminFichier)

    doc.pipe(stream)

    const possibleFonts = [
      'C:\\Windows\\Fonts\\arial.ttf',
      'C:\\Windows\\Fonts\\arialuni.ttf',
      '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
      '/usr/share/fonts/truetype/freefont/FreeSans.ttf'
    ]
    let chosenFont = null
    for (const p of possibleFonts) {
      try { if (fs.existsSync(p)) { chosenFont = p; break } } catch (e) {}
    }
    if (chosenFont) { try { doc.font(chosenFont) } catch (e) {} }

    doc.fontSize(18).text('Historique des prédictions', { align: 'center' })
    doc.fontSize(10).text(`Généré le : ${new Date().toLocaleDateString('fr-FR')}`, { align: 'right' })
    doc.moveDown(0.5)

    if (donnees.length === 0) {
      doc.fontSize(12).text('Aucune donnée à exporter.')
      doc.end()
      stream.on('finish', () => resolve(cheminFichier))
      stream.on('error', reject)
      return
    }

    const colonnes = Object.keys(donnees[0])
    const largeurs = {
      numero: 40, date_prediction: 95, type_examen: 60,
      moyenne_finale_predite: 80, mention: 80, statut: 60, message_motivant: 115
    }

    const posX = 30
    let posY = doc.y
    const hauteurLigne = 20
    const hauteurEntete = 25

    doc.font('Helvetica-Bold').fontSize(9)
    colonnes.forEach((col, i) => {
      const x = posX + colonnes.slice(0, i).reduce((sum, c) => sum + (largeurs[c] || 70), 0)
      const width = largeurs[col] || 70
      doc.rect(x, posY, width, hauteurEntete).fill('#4a5568').stroke()
      doc.fill('#ffffff').text(col.toUpperCase().replace(/_/g, ' '), x + 5, posY + 4, { width: width - 10, fontSize: 8, align: 'left' })
    })

    posY += hauteurEntete
    doc.fill('#000000')

    donnees.forEach((row, rowIndex) => {
      doc.font('Helvetica').fontSize(8)
      const alternateColor = rowIndex % 2 === 0 ? '#ffffff' : '#f7fafc'
      colonnes.forEach((col, i) => {
        const x = posX + colonnes.slice(0, i).reduce((sum, c) => sum + (largeurs[c] || 70), 0)
        const width = largeurs[col] || 70
        doc.rect(x, posY, width, hauteurLigne).fill(alternateColor).stroke()
        let cellValue = col === 'date_prediction' ? formatPdfDate(row[col]) : sanitizePdfText(row[col]) || '—'
        if (col === 'message_motivant' && cellValue.length > 30) cellValue = cellValue.substring(0, 30) + '...'
        doc.fill('#000000').text(String(cellValue), x + 5, posY + 3, { width: width - 10, fontSize: 7, align: 'left' })
      })
      posY += hauteurLigne
    })

    doc.moveDown(2)
    doc.fontSize(8).text('Rapport généré par PrediNajah', { align: 'center' })
    doc.end()
    stream.on('finish', () => resolve(cheminFichier))
    stream.on('error', reject)
  })
}

// ─── PDF Stats Export (VERSION CORRIGÉE) ─────────────────────────────────────

const exporterPDFFromHtmlStats = async (donnees, nomFichier) => {
  const cheminFichier = path.join('uploads/rapports', nomFichier + '.pdf')

  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(cheminFichier)
    const doc = new PDFDocument({
      autoFirstPage: true,
      bufferPages: true,
      margin: 0,
      size: 'A4'      // 595 x 842 pts
    })
    doc.pipe(stream)

    const PAGE_W = 595
    const PAGE_H = 842
    const MARGIN = 36

    const stats = Array.isArray(donnees) ? donnees[0] : donnees

    const totalEleves = stats.total_eleves ?? stats.nombre_total_eleves ?? 0
    const totalEtablissements = stats.total_etablissements ?? 0
    const admis = stats.admis ?? 0
    const ajournes = stats.ajournes ?? 0
    const tauxReussite = totalEleves > 0
      ? Math.round((admis / totalEleves) * 100)
      : Math.round(stats.taux_reussite ?? 0)
    const tauxEchec = totalEleves > 0
      ? Math.round((ajournes / totalEleves) * 100)
      : Math.round(stats.taux_echec ?? 0)

    // ── 1. Header bar ──────────────────────────────────────────────────────────
    doc.rect(0, 0, PAGE_W, 72).fill('#1D3CB0')

    // Logo circle
    doc.circle(MARGIN + 20, 36, 20).fill('#FFFFFF')
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#1D3CB0').text('PN', MARGIN + 12, 30)

    // Title
    doc
      .font('Helvetica-Bold')
      .fontSize(20)
      .fillColor('#FFFFFF')
      .text('Rapport Statistiques', MARGIN + 52, 20, { width: PAGE_W - MARGIN * 2 - 52 })

    doc
      .font('Helvetica')
      .fontSize(10)
      .fillColor('#BFD4FF')
      .text('PrediNajah — Anticiper. Améliorer. Réussir.', MARGIN + 52, 44, { width: PAGE_W - MARGIN * 2 - 52 })

    // Date badge (top-right)
    const today = new Date().toLocaleDateString('fr-FR')
    const dateX = PAGE_W - MARGIN - 110
    roundedRect(doc, dateX, 22, 110, 28, 6, '#2347C5', null)
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor('#FFFFFF')
      .text(`Généré le ${today}`, dateX + 6, 31, { width: 98, align: 'center' })

    // ── 2. Section title ───────────────────────────────────────────────────────
    let curY = 90

    doc
      .font('Helvetica-Bold')
      .fontSize(13)
      .fillColor('#0F172A')
      .text('Vue d\'ensemble', MARGIN, curY)

    doc
      .moveTo(MARGIN, curY + 18)
      .lineTo(PAGE_W - MARGIN, curY + 18)
      .lineWidth(1)
      .strokeColor('#E2E8F0')
      .stroke()

    curY += 28

    // ── 3. Stat cards (2 x 2 grid) ─────────────────────────────────────────────
    const CARD_W = (PAGE_W - MARGIN * 2 - 16) / 2
    const CARD_H = 72
    const GAP = 16

    const cards = [
      { label: 'Établissements enregistrés', value: totalEtablissements, unit: '', color: '#6366F1' },
      { label: 'Élèves analysés', value: totalEleves, unit: '', color: '#D97706' },
      { label: 'Élèves admis', value: admis, unit: '', color: '#22C55E' },
      { label: 'Élèves ajournés', value: ajournes, unit: '', color: '#EF4444' },
    ]

    cards.forEach((card, i) => {
      const col = i % 2
      const row = Math.floor(i / 2)
      const x = MARGIN + col * (CARD_W + GAP)
      const y = curY + row * (CARD_H + GAP)
      drawStatCard(doc, x, y, CARD_W, CARD_H, card.label, card.value, card.unit, card.color)
    })

    curY += 2 * (CARD_H + GAP) + 8

    // ── 4. Highlight total card ───────────────────────────────────────────────
    roundedRect(doc, MARGIN, curY, PAGE_W - MARGIN * 2, 54, 8, '#F8FAFF', '#C7D7FD')

    doc
      .font('Helvetica-Bold')
      .fontSize(13)
      .fillColor('#1563E0')
      .text('Total élèves analysés', MARGIN + 16, curY + 10, { width: 220 })

    doc
      .font('Helvetica-Bold')
      .fontSize(28)
      .fillColor('#1D3CB0')
      .text(String(totalEleves), PAGE_W - MARGIN - 90, curY + 8, { width: 80, align: 'right' })

    curY += 70

    // ── 5. Analyse section (matching statistics page) ──────────────────────────
    // Analysis box
    const ANALYSIS_H = 140
    roundedRect(doc, MARGIN, curY, PAGE_W - MARGIN * 2, ANALYSIS_H, 8, '#FAFBFF', '#E2E8F0')

    // Title with search icon representation
    doc
      .font('Helvetica-Bold')
      .fontSize(13)
      .fillColor('#1563E0')
      .text('Analyse', MARGIN + 14, curY + 10, { width: 250 })

    // Build analysis items matching statistics page logic
    const analyseItems = [
      admis > ajournes
        ? 'La majorité des élèves analysés sont admis'
        : 'Plus d\'élèves ajournés qu\'admis — attention requise',
      tauxReussite >= 75 ? 'Taux de réussite élevé' : 'Taux de réussite à améliorer',
      tauxReussite >= 50 ? 'Tendance globale : positive' : 'Tendance globale : à surveiller',
    ]

    const analysisDotColor = '#1563E0'

    analyseItems.forEach((item, idx) => {
      const itemY = curY + 32 + idx * 32

      // Bullet dot
      doc.circle(MARGIN + 14, itemY + 4, 3.5).fill(analysisDotColor)

      // Analysis text
      doc
        .font('Helvetica')
        .fontSize(10)
        .fillColor('#334155')
        .text(item, MARGIN + 26, itemY, { width: 320 })
    })

    // Bar chart on the right
    drawMiniBarChart(doc, PAGE_W - MARGIN - 160, curY + 12, 150, 115, admis, ajournes)

    curY += ANALYSIS_H + 20

    // ── 6. Performance summary banner ──────────────────────────────────────────
    const perfColor = tauxReussite >= 75 ? '#22C55E' : tauxReussite >= 50 ? '#F59E0B' : '#EF4444'
    const perfBg    = tauxReussite >= 75 ? '#F0FDF4' : tauxReussite >= 50 ? '#FFFBEB' : '#FEF2F2'
    const perfBorder= tauxReussite >= 75 ? '#BBF7D0' : tauxReussite >= 50 ? '#FDE68A' : '#FECACA'
    const perfLabel = tauxReussite >= 75 ? 'Performance globale : Très bonne'
                    : tauxReussite >= 50 ? 'Performance globale : Correcte'
                    :                     'Performance globale : À améliorer'

    roundedRect(doc, MARGIN, curY, PAGE_W - MARGIN * 2, 40, 8, perfBg, perfBorder)

    doc
      .font('Helvetica-Bold')
      .fontSize(12)
      .fillColor(perfColor)
      .text(perfLabel, MARGIN + 16, curY + 12, { width: PAGE_W - MARGIN * 2 - 32, align: 'center' })

    curY += 56

    // ── 7. Note bas de page ────────────────────────────────────────────────────
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor('#94A3B8')
      .text(
        'Cette analyse a été générée automatiquement par le système PrediNajah sur la base des prédictions effectuées.',
        MARGIN, curY, { width: PAGE_W - MARGIN * 2, align: 'center' }
      )

    // ── 8. Footer ──────────────────────────────────────────────────────────────
    doc.rect(0, PAGE_H - 40, PAGE_W, 40).fill('#1D3CB0')

    doc
      .font('Helvetica-Bold')
      .fontSize(10)
      .fillColor('#FFFFFF')
      .text('Rapport généré par PrediNajah', 0, PAGE_H - 26, { width: PAGE_W, align: 'center' })

    doc.end()
    stream.on('finish', () => resolve(cheminFichier))
    stream.on('error', reject)
  })
}

// ─── PDF Export (Historique — HTML-style alias) ───────────────────────────────

const exporterPDFFromHtml = async (donnees, nomFichier) => {
  const cheminFichier = path.join('uploads/rapports', nomFichier + '.pdf')

  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(cheminFichier)
    const doc = new PDFDocument({ autoFirstPage: true, bufferPages: true, margin: 30 })
    doc.pipe(stream)

    doc.fontSize(18).text('Historique des prédictions', { align: 'center' })
    doc.fontSize(10).text(`Généré le : ${new Date().toLocaleDateString('fr-FR')}`, { align: 'right' })
    doc.moveDown(0.5)

    if (donnees.length === 0) {
      doc.fontSize(12).text('Aucune donnée à exporter.')
      doc.end()
      stream.on('finish', () => resolve(cheminFichier))
      stream.on('error', reject)
      return
    }

    const colonnes = Object.keys(donnees[0])
    const largeurs = {
      numero: 40, date_prediction: 95, type_examen: 60,
      moyenne_finale_predite: 80, mention: 80, statut: 60, message_motivant: 115
    }

    const posX = 30
    let posY = doc.y
    const hauteurLigne = 20
    const hauteurEntete = 25

    doc.font('Helvetica-Bold').fontSize(9)
    colonnes.forEach((col, i) => {
      const x = posX + colonnes.slice(0, i).reduce((sum, c) => sum + (largeurs[c] || 70), 0)
      const width = largeurs[col] || 70
      doc.rect(x, posY, width, hauteurEntete).fill('#4a5568').stroke()
      doc.fill('#ffffff').text(col.toUpperCase().replace(/_/g, ' '), x + 5, posY + 4, { width: width - 10, fontSize: 8, align: 'left' })
    })

    posY += hauteurEntete
    doc.fill('#000000').font('Helvetica').fontSize(8)

    donnees.forEach((row, rowIndex) => {
      const alternateColor = rowIndex % 2 === 0 ? '#ffffff' : '#f7fafc'
      colonnes.forEach((col, i) => {
        const x = posX + colonnes.slice(0, i).reduce((sum, c) => sum + (largeurs[c] || 70), 0)
        const width = largeurs[col] || 70
        doc.rect(x, posY, width, hauteurLigne).fill(alternateColor).stroke()
        let cellValue = col === 'date_prediction' ? formatPdfDate(row[col]) : sanitizePdfText(row[col]) || '—'
        if (col === 'message_motivant' && cellValue.length > 30) cellValue = cellValue.substring(0, 30) + '...'
        doc.fill('#000000').text(String(cellValue), x + 5, posY + 3, { width: width - 10, fontSize: 7, align: 'left' })
      })
      posY += hauteurLigne
    })

    doc.moveDown(2)
    doc.fontSize(8).text('Rapport généré par PrediNajah', { align: 'center' })
    doc.end()
    stream.on('finish', () => resolve(cheminFichier))
    stream.on('error', reject)
  })
}

module.exports = { exporterExcel, exporterPDF, exporterPDFFromHtml, exporterPDFFromHtmlStats }