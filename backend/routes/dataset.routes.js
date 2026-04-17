const express    = require('express')
const router     = express.Router()
const multer     = require('multer')
const path       = require('path')
const {
  importerFichierHandler,
  historiqueHandler,
  predictionsDatasetHandler,
  detailPredictionHandler,
  supprimerDatasetHandler
} = require('../controllers/dataset.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

const uploadsDir = path.join(__dirname, '..', 'uploads')

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename:    (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
})

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    if (['.csv', '.xlsx', '.xls'].includes(ext)) cb(null, true)
    else cb(new Error('❌ Format non supporté.'))
  }
})

// POST   /api/dataset/importer
// GET    /api/dataset/historique?nom_fichier=&format_fichier=&date=&page=&limit=
// GET    /api/dataset/:id/predictions?full_name=&moyenne_min=&moyenne_max=&statut=&page=&limit=
// GET    /api/dataset/prediction/:id
// DELETE /api/dataset/:id

router.post('/importer',              authMiddleware, upload.single('fichier'), importerFichierHandler)
router.get('/historique',             authMiddleware, historiqueHandler)
router.get('/:id/predictions',        authMiddleware, predictionsDatasetHandler)
router.get('/prediction/:id',         authMiddleware, detailPredictionHandler)
router.delete('/:id',                 authMiddleware, supprimerDatasetHandler)

module.exports = router