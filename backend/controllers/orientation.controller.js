const { getOrientation, getFilieres } = require('../models/orientation.model')

// ─── Orientation BAC (déjà existant) ─────────────────────────────────────────
const orientationBac = async (req, res) => {
  const { note, filiere } = req.body
  if (!note || !filiere)
    return res.status(400).json({ message: '❌ note et filiere sont obligatoires.' })

  const noteFloat = parseFloat(note)
  if (isNaN(noteFloat) || noteFloat < 0 || noteFloat > 20)
    return res.status(400).json({ message: '❌ La note doit être entre 0 et 20.' })

  if (noteFloat < 10) {
    return res.status(200).json({
      message: '✅ Résultat orientation',
      data: {
        note: noteFloat, filiere, admis: false, specialites: [],
        conseil: '📚 Note insuffisante. Envisagez une formation professionnelle.'
      }
    })
  }

  try {
    const result = await getOrientation(filiere, noteFloat)
    if (!result)
      return res.status(404).json({ message: '❌ Aucune orientation trouvée.' })

    const specialites = result.specialites.split(',').map(s => s.trim()).filter(s => s.length > 0)
    return res.status(200).json({
      message: '✅ Orientation trouvée !',
      data: {
        note: noteFloat, filiere, admis: true, specialites,
        conseil: `🎓 Avec ${noteFloat}/20 en ${filiere}, vous pouvez accéder à ces filières.`
      }
    })
  } catch (err) {
    return res.status(500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

// ─── Orientation BEM (NOUVEAU) ────────────────────────────────────────────────
const orientationBem = async (req, res) => {
  const {
    physique, mathematiques, sciences,        // modules scientifiques
    arabe, francais, anglais, histoire_geo    // modules littéraires
  } = req.body

  // ─── Validation ──────────────────────────────────────────────────────────
  const tousLesChamps = { physique, mathematiques, sciences, arabe, francais, anglais, histoire_geo }
  for (const [nom, val] of Object.entries(tousLesChamps)) {
    if (val === undefined || val === null || val === '') {
      return res.status(400).json({ message: `❌ Le champ "${nom}" est obligatoire.` })
    }
    const n = parseFloat(val)
    if (isNaN(n) || n < 0 || n > 20) {
      return res.status(400).json({ message: `❌ "${nom}" doit être entre 0 et 20.` })
    }
  }

  // ─── Calcul des moyennes ──────────────────────────────────────────────────
  const moyenneScientifique = parseFloat((
    (parseFloat(physique) + parseFloat(mathematiques) + parseFloat(sciences)) / 3
  ).toFixed(2))

  const moyenneLettres = parseFloat((
    (parseFloat(arabe) + parseFloat(francais) + parseFloat(anglais) + parseFloat(histoire_geo)) / 4
  ).toFixed(2))

  // ─── Comparaison ──────────────────────────────────────────────────────────
  const filiere_recommandee = moyenneScientifique >= moyenneLettres
    ? 'scientifique'
    : 'lettres'

  const ecart = Math.abs(moyenneScientifique - moyenneLettres).toFixed(2)

  // ─── Message selon le résultat ────────────────────────────────────────────
  let conseil = ''
  let details = ''

  if (filiere_recommandee === 'scientifique') {
    conseil = `🔬 Votre profil est orienté Sciences ! Votre moyenne scientifique (${moyenneScientifique}/20) est supérieure à votre moyenne littéraire (${moyenneLettres}/20).`
    details = 'Vous êtes recommandé(e) pour la filière Scientifique, Mathématiques ou Technique au lycée.'
  } else {
    conseil = `📚 Votre profil est orienté Lettres ! Votre moyenne littéraire (${moyenneLettres}/20) est supérieure à votre moyenne scientifique (${moyenneScientifique}/20).`
    details = 'Vous êtes recommandé(e) pour la filière Lettres, Langues ou Gestion au lycée.'
  }

  return res.status(200).json({
    message: '✅ Orientation BEM calculée !',
    data: {
      notes: {
        scientifique: { physique: parseFloat(physique), mathematiques: parseFloat(mathematiques), sciences: parseFloat(sciences) },
        lettres:      { arabe: parseFloat(arabe), francais: parseFloat(francais), anglais: parseFloat(anglais), histoire_geo: parseFloat(histoire_geo) }
      },
      moyennes: {
        scientifique: moyenneScientifique,
        lettres:      moyenneLettres,
        ecart:        parseFloat(ecart)
      },
      filiere_recommandee,
      conseil,
      details
    }
  })
}

const listerFilieres = async (req, res) => {
  try {
    const filieres = await getFilieres()
    return res.status(200).json({ message: '✅ Filières récupérées !', data: filieres })
  } catch (err) {
    return res.status(500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

module.exports = { orientationBac, orientationBem, listerFilieres }