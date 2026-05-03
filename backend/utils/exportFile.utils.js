const xlsx = require('xlsx')
const fs = require('fs')
const path = require('path')
const PDFDocument = require('pdfkit')

const dossier = path.join('uploads/rapports')

if (!fs.existsSync(dossier)) {
  fs.mkdirSync(dossier, { recursive: true })
}

const exporterExcel = (donnees, nomFichier) => {
  const feuille = xlsx.utils.json_to_sheet(donnees)
  const classeur = xlsx.utils.book_new()
  xlsx.utils.book_append_sheet(classeur, feuille, 'Rapport')

  const cheminFichier = path.join('uploads/rapports', nomFichier + '.xlsx')
  xlsx.writeFile(classeur, cheminFichier)

  return cheminFichier
}

const exporterPDF = (donnees, nomFichier) => {
  return new Promise((resolve, reject) => {
    const cheminFichier = path.join('uploads/rapports', nomFichier + '.pdf')
    const doc = new PDFDocument()
    const stream = fs.createWriteStream(cheminFichier)

    doc.pipe(stream)
    
    // Header
    doc.fontSize(18).font('Helvetica-Bold').text('Historique des prédictions', { align: 'center' })
    doc.fontSize(10).font('Helvetica').text(`Généré le : ${new Date().toLocaleDateString('fr-FR')}`, { align: 'right' })
    doc.moveDown(0.5)

    if (donnees.length === 0) {
      doc.fontSize(12).text('Aucune donnée à exporter.')
      doc.end()
      stream.on('finish', () => resolve(cheminFichier))
      stream.on('error', reject)
      return
    }

    // Table setup
    const colonnes = Object.keys(donnees[0])
    const largeurs = {
      numero: 40,
      date_prediction: 80,
      type_examen: 60,
      moyenne_finale_predite: 80,
      mention: 80,
      statut: 60,
      message_motivant: 130
    }

    const posX = 30
    let posY = doc.y
    const hauteurLigne = 20
    const hauteurEntete = 25

    // Draw table header
    doc.font('Helvetica-Bold').fontSize(9)
    colonnes.forEach((col, i) => {
      const x = posX + colonnes.slice(0, i).reduce((sum, c) => sum + (largeurs[c] || 70), 0)
      const width = largeurs[col] || 70
      
      // Background color for header
      doc.rect(x, posY, width, hauteurEntete).fill('#4a5568').stroke()
      
      // Header text
      doc.fill('#ffffff').text(col.toUpperCase().replace(/_/g, ' '), x + 5, posY + 4, {
        width: width - 10,
        fontSize: 8,
        align: 'left'
      })
    })

    posY += hauteurEntete
    doc.fill('#000000')

    // Draw table rows
    donnees.forEach((row, rowIndex) => {
      doc.font('Helvetica').fontSize(8)
      const alternateColor = rowIndex % 2 === 0 ? '#ffffff' : '#f7fafc'
      
      colonnes.forEach((col, i) => {
        const x = posX + colonnes.slice(0, i).reduce((sum, c) => sum + (largeurs[c] || 70), 0)
        const width = largeurs[col] || 70
        
        // Background color for row
        doc.rect(x, posY, width, hauteurLigne).fill(alternateColor).stroke()
        
        // Cell text
        let cellValue = row[col] || '—'
        if (col === 'message_motivant' && cellValue && cellValue.length > 30) {
          cellValue = cellValue.substring(0, 30) + '...'
        }
        
        doc.fill('#000000').text(String(cellValue), x + 5, posY + 3, {
          width: width - 10,
          fontSize: 7,
          align: 'left'
        })
      })

      posY += hauteurLigne
    })

    // Footer
    doc.moveDown(2)
    doc.fontSize(8).text('Rapport généré par PrediNajah', { align: 'center' })

    doc.end()
    stream.on('finish', () => resolve(cheminFichier))
    stream.on('error', reject)
  })
}

module.exports = { exporterExcel, exporterPDF }