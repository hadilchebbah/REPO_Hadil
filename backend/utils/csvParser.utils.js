const csvParser = require('csv-parser')
const xlsx = require('xlsx')
const fs = require('fs')

const colonnesRequises = ['id_eleve', 'moyenne_t1', 'moyenne_t2', 'moyenne_t3']

const validerColonnes = (colonnes) => {
  return colonnesRequises.every(col => colonnes.includes(col))
}

const lireCSV = (cheminFichier) => {
  return new Promise((resolve, reject) => {
    const lignes = []
    fs.createReadStream(cheminFichier)
      .pipe(csvParser())
      .on('data', (ligne) => lignes.push(ligne))
      .on('end', () => resolve(lignes))
      .on('error', (err) => reject(err))
  })
}

const lireExcel = (cheminFichier) => {
  const classeur = xlsx.readFile(cheminFichier)
  const premiereFeuille = classeur.SheetNames[0]
  const lignes = xlsx.utils.sheet_to_json(classeur.Sheets[premiereFeuille])
  return lignes
}

const parserFichier = async (cheminFichier, formatFichier) => {
  let lignes = []

  if (formatFichier === 'csv') {
    lignes = await lireCSV(cheminFichier)
  } else if (formatFichier === 'xlsx' || formatFichier === 'xls') {
    lignes = lireExcel(cheminFichier)
  } else {
    throw { status: 400, message: 'Format de fichier non supporté.' }
  }

  if (lignes.length === 0) {
    throw { status: 400, message: 'Le fichier est vide.' }
  }

  const colonnes = Object.keys(lignes[0])
  if (!validerColonnes(colonnes)) {
    throw { status: 400, message: `Colonnes manquantes. Colonnes requises : ${colonnesRequises.join(', ')}` }
  }

  return lignes
}

module.exports = { parserFichier, validerColonnes }