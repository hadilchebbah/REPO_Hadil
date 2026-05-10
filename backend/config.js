const { pool } = require('./db')
const bcrypt = require('bcrypt')

const createTables = async () => {

  await pool.query(`
  CREATE TABLE IF NOT EXISTS Utilisateur (
    utilisateur_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(200),
    email VARCHAR(100) UNIQUE,
    mot_de_passe VARCHAR(255),
    est_verifie BOOLEAN DEFAULT FALSE,
    date_creation DATETIME DEFAULT NOW()
  )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Administrateur (
      id_adm INT PRIMARY KEY AUTO_INCREMENT UNIQUE,
      utilisateur_id INT,
      FOREIGN KEY (utilisateur_id) REFERENCES Utilisateur(utilisateur_id)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Etablissement (
      id_etab INT PRIMARY KEY AUTO_INCREMENT UNIQUE,
      utilisateur_id INT,
      nom VARCHAR(50),
      adresse VARCHAR(255),
      wilaya VARCHAR(100),
      telephone VARCHAR(20),
      type ENUM('CEM', 'LYCEE'),
      FOREIGN KEY (utilisateur_id) REFERENCES Utilisateur(utilisateur_id)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Eleve (
      id_eleve INT PRIMARY KEY AUTO_INCREMENT,
      utilisateur_id INT,
      full_name VARCHAR(200),
      date_naissance DATE,
      sexe ENUM('M','F'),
      classe ENUM('BEM', 'BAC'),
      FOREIGN KEY (utilisateur_id) REFERENCES Utilisateur(utilisateur_id)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Notes (
      notes_id INT PRIMARY KEY AUTO_INCREMENT,
      id_eleve INT,
      type_examen ENUM('BEM','BAC'),
      moyenne_t1 FLOAT,
      moyenne_t2 FLOAT,
      moyenne_t3 FLOAT,
      moyenne_calculee FLOAT,
      FOREIGN KEY (id_eleve) REFERENCES Eleve(id_eleve)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS ModeleML (
      modele_id INT PRIMARY KEY AUTO_INCREMENT,
      version_id VARCHAR(50),
      date_entrainement DATETIME,
      hyperparametres JSON,
      statut ENUM('archivé','actif')
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Prediction (
      prediction_id INT PRIMARY KEY AUTO_INCREMENT,
      id_eleve INT,
      modele_id INT,
      type_examen ENUM('BEM','BAC'),
      moyenne_finale_predite FLOAT,
      mention ENUM('Passable','Assez Bien','Bien','Très Bien','Excellent'),
      statut ENUM('Admis','Ajourné'),
      message_motivant TEXT,
      date_prediction DATETIME DEFAULT NOW(),
      est_sauvegardee BOOLEAN,
      FOREIGN KEY (id_eleve) REFERENCES Eleve(id_eleve),
      FOREIGN KEY (modele_id) REFERENCES ModeleML(modele_id)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Dataset (
      dataset_id INT PRIMARY KEY AUTO_INCREMENT,
      id_etab INT,
      nom_fichier VARCHAR(300),
      format_fichier VARCHAR(50),
      date_importation DATETIME DEFAULT NOW(),
      statut ENUM('Valide','Invalide'),
      nombre_eleves INT,
      FOREIGN KEY (id_etab) REFERENCES Etablissement(id_etab)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS PredictionEtablissement (
      prediction_etab_id INT PRIMARY KEY AUTO_INCREMENT,
      id_etab INT,
      modele_id INT,
      id_dataset INT,
      full_name VARCHAR(200),
      moyenne_t1 FLOAT,
      moyenne_t2 FLOAT,
      moyenne_t3 FLOAT,
      moyenne_finale_predite FLOAT,
      mention ENUM('Passable','Assez Bien','Bien','Très Bien','Excellent'),
      statut ENUM('Admis','Ajourné'),
      message_motivant TEXT,
      date_prediction DATETIME DEFAULT NOW(),
      FOREIGN KEY (id_etab) REFERENCES Etablissement(id_etab),
      FOREIGN KEY (modele_id) REFERENCES ModeleML(modele_id),
      FOREIGN KEY (id_dataset) REFERENCES Dataset(dataset_id)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS MetriquesModele (
      metriques_id INT PRIMARY KEY AUTO_INCREMENT,
      modele_id INT,
      accuracy FLOAT,
      precision_score FLOAT,
      recall_score FLOAT,
      f1_score FLOAT,
      confusion_matrix JSON,
      date_evaluation DATETIME DEFAULT NOW(),
      FOREIGN KEY (modele_id) REFERENCES ModeleML(modele_id)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Statistique (
      stat_id INT PRIMARY KEY AUTO_INCREMENT,
      id_etab INT,
      taux_reussite DOUBLE,
      taux_echec DOUBLE,
      nombre_total_eleves INT,
      moyenne_generale DOUBLE,
      date_creation DATETIME DEFAULT NOW(),
      FOREIGN KEY (id_etab) REFERENCES Etablissement(id_etab)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Rapport (
      rapport_id INT PRIMARY KEY AUTO_INCREMENT,
      id_etab INT,
      stats_id INT,
      format ENUM('PDF','Excel'),
      date_generation DATETIME DEFAULT NOW(),
      type VARCHAR(100),
      FOREIGN KEY (id_etab) REFERENCES Etablissement(id_etab),
      FOREIGN KEY (stats_id) REFERENCES Statistique(stat_id)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS ReinitialisationMDP (
      id INT PRIMARY KEY AUTO_INCREMENT,
      utilisateur_id INT,
      code VARCHAR(6),
      expire_at DATETIME,
      utilise BOOLEAN DEFAULT FALSE,
      FOREIGN KEY (utilisateur_id) REFERENCES Utilisateur(utilisateur_id)
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS OrientationBac (
      id INT PRIMARY KEY AUTO_INCREMENT,
      filiere VARCHAR(50),
      note_min FLOAT,
      note_max FLOAT,
      specialites TEXT
    )`)

  // Remplir OrientationBac si vide
  const [rows] = await pool.query(`SELECT COUNT(*) as total FROM OrientationBac`)
  if (rows[0].total === 0) {
    await pool.query(`
      INSERT INTO OrientationBac (filiere, note_min, note_max, specialites) VALUES
      ('scientifique', 16.0, 20.0, 'Médecine, Pharmacie, Médecine Dentaire, Génie Biomédical, Écoles Supérieures d''Ingénieurs, Polytechnique, Classes Préparatoires'),
      ('scientifique', 14.0, 15.99, 'Informatique, Génie Logiciel, Physique, Chimie, Génie Électrique, Génie Civil, Biologie'),
      ('scientifique', 12.0, 13.99, 'Biologie, Agronomie, Géologie, Chimie Appliquée, Sciences de la Nature et de la Vie'),
      ('scientifique', 10.0, 11.99, 'Technologie, Sciences Appliquées, Techniques de Laboratoire'),
      ('mathematiques', 16.0, 20.0, 'Génie Civil, Architecture, Informatique, Statistiques, Génie Électrique, Automatique, Écoles Supérieures d''Ingénieurs'),
      ('mathematiques', 14.0, 15.99, 'Informatique, Économie, Gestion, Électrotechnique, Statistiques'),
      ('mathematiques', 12.0, 13.99, 'Comptabilité, Gestion, Administration'),
      ('mathematiques', 10.0, 11.99, 'Sciences Sociales, Droit'),
      ('lettres', 16.0, 20.0, 'Droit, Sciences Politiques, Traduction, Interprétariat, Anglais, Français, Espagnol, Allemand, Italien, Russe, Chinois'),
      ('lettres', 14.0, 15.99, 'Histoire, Géographie, Anglais, Français, Espagnol, Allemand, Psychologie, Sociologie'),
      ('lettres', 12.0, 13.99, 'Psychologie, Sciences de l''Éducation, Sociologie, Anglais, Français'),
      ('lettres', 10.0, 11.99, 'Arts, Communication, Sciences Islamiques, Anglais'),
      ('gestion', 16.0, 20.0, 'Finance, Banque, HEC, Économie, Marketing, Commerce International, Anglais des Affaires'),
      ('gestion', 14.0, 15.99, 'Comptabilité, Marketing, Management, Administration, Anglais'),
      ('gestion', 12.0, 13.99, 'Gestion des Entreprises, Logistique, Ressources Humaines'),
      ('gestion', 10.0, 11.99, 'Commerce, Administration, Services'),
      ('technique_math', 16.0, 20.0, 'Génie Mécanique, Génie Électronique, Robotique, Automatique, Écoles Supérieures d''Ingénieurs'),
      ('technique_math', 14.0, 15.99, 'Génie Industriel, Électrotechnique, Maintenance Industrielle'),
      ('technique_math', 12.0, 13.99, 'Génie des Procédés, BTP, Génie Civil'),
      ('technique_math', 10.0, 11.99, 'Technologie, Formation Professionnelle Technique'),
      ('langues', 16.0, 20.0, 'Traduction, Interprétariat, Anglais, Français, Espagnol, Allemand, Italien, Russe, Chinois, Japonais, Sciences Politiques, Diplomatie, Relations Internationales'),
      ('langues', 14.0, 15.99, 'Anglais, Français, Espagnol, Allemand, Traduction, Tourisme, Communication Internationale, Journalisme'),
      ('langues', 12.0, 13.99, 'Anglais, Français, Espagnol, Tourisme, Hôtellerie, Communication, Sciences de l''Éducation'),
      ('langues', 10.0, 11.99, 'Anglais, Français, Tourisme, Communication, Formation Linguistique')
    `)
    console.log('✅ Table OrientationBac remplie !')
  }

  // Remplir ModeleML si vide
  const [modeles] = await pool.query(`SELECT COUNT(*) as total FROM ModeleML`)
  if (modeles[0].total === 0) {
    await pool.query(`
      INSERT INTO ModeleML (version_id, date_entrainement, hyperparametres, statut) VALUES
      ('linear_regression', '2026-05-05 07:26:27', NULL, 'actif'),
      ('random_forest',     '2026-05-05 07:26:27', NULL, 'archivé'),
      ('xgboost',           '2026-05-05 07:26:27', NULL, 'archivé'),
      ('lightgbm',          '2026-05-05 07:26:27', NULL, 'archivé'),
      ('catboost',          '2026-05-05 07:26:27', NULL, 'archivé')
    `)
    console.log('✅ Table ModeleML remplie !')
  }

  // Créer compte Admin si n'existe pas
  const [admins] = await pool.query(
    `SELECT COUNT(*) as total FROM Utilisateur WHERE email = 'predinajah@gmail.com'`
  )
  if (admins[0].total === 0) {
    const hashedPassword = await bcrypt.hash('Admin2026!', 10)
    const [result] = await pool.query(`
      INSERT INTO Utilisateur (full_name, email, mot_de_passe, est_verifie)
      VALUES ('Administrateur', 'predinajah@gmail.com', ?, TRUE)
    `, [hashedPassword])
    await pool.query(`
      INSERT INTO Administrateur (utilisateur_id) VALUES (?)
    `, [result.insertId])
    console.log('✅ Compte admin créé !')
  }

  console.log('✅ Toutes les tables sont créées !')
}

module.exports = createTables