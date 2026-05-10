const express = require('express')
const router = express.Router()
const { systemOverviewHandler, calculerTauxReussiteEchecHandler, genererVisualisationsHandler, exporterRapportPDFHandler, exporterRapportExcelHandler, genererRapportAnnuelHandler } = require('../controllers/rapport.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

router.get('/overview', authMiddleware, systemOverviewHandler)
router.get('/taux', authMiddleware, calculerTauxReussiteEchecHandler)
router.get('/visualisations', authMiddleware, genererVisualisationsHandler)
router.get('/exporter-pdf', authMiddleware, exporterRapportPDFHandler)
router.get('/exporter-excel', authMiddleware, exporterRapportExcelHandler)
router.get('/annuel', authMiddleware, genererRapportAnnuelHandler)

module.exports = router