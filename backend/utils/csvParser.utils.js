const xlsx = require('xlsx')
const path = require('path')

const parseFile = (filePath, originalName) => {
  const ext = path.extname(originalName).toLowerCase()

  let workbook
  if (ext === '.csv') {
    workbook = xlsx.readFile(filePath, { type: 'file' })
  } else if (ext === '.xlsx' || ext === '.xls') {
    workbook = xlsx.readFile(filePath)
  } else {
    throw { status: 400, message: '❌ Format non supporté. Utilisez CSV ou Excel.' }
  }

  const sheetName = workbook.SheetNames[0]
  const sheet     = workbook.Sheets[sheetName]
  const rows      = xlsx.utils.sheet_to_json(sheet)

  if (rows.length === 0) {
    throw { status: 400, message: '❌ Le fichier est vide.' }
  }

  // Vérifier les colonnes obligatoires — sans type_examen
  const required = ['full_name', 'moyenne_t1', 'moyenne_t2', 'moyenne_t3']
  const firstRow = Object.keys(rows[0]).map(k => k.toLowerCase().trim())

  for (const col of required) {
    if (!firstRow.includes(col)) {
      throw { status: 400, message: `❌ Colonne manquante: ${col}. Colonnes requises: ${required.join(', ')}` }
    }
  }

  // Normaliser les données — sans type_examen
  return rows.map(row => ({
    full_name:  String(row.full_name  || row.Full_Name  || '').trim(),
    moyenne_t1: parseFloat(row.moyenne_t1 || row.Moyenne_T1),
    moyenne_t2: parseFloat(row.moyenne_t2 || row.Moyenne_T2),
    moyenne_t3: parseFloat(row.moyenne_t3 || row.Moyenne_T3),
  })).filter(row =>
    row.full_name &&
    !isNaN(row.moyenne_t1) &&
    !isNaN(row.moyenne_t2) &&
    !isNaN(row.moyenne_t3)
  )
}

module.exports = { parseFile }