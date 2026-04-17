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
    doc.fontSize(16).text('Rapport', { align: 'center' })
    doc.moveDown()

    donnees.forEach(item => {
      doc.fontSize(12).text(JSON.stringify(item))
      doc.moveDown()
    })

    doc.end()
    stream.on('finish', () => resolve(cheminFichier))
    stream.on('error', reject)
  })
}

module.exports = { exporterExcel, exporterPDF }