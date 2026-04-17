const { pool } = require('./db')

const createTables = async () => {

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Utilisateur (
      utilisateur_id INT PRIMARY KEY AUTO_INCREMENT,
      full_name VARCHAR(200),
      email VARCHAR(100) UNIQUE,
      mot_de_passe VARCHAR(255),
      date_creation DATETIME DEFAULT NOW()
    )`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Administrateur (
      id_adm INT PRIMARY KEY AUTO_INCREMENT UNIQUE,
      utilisateur_id INT,
      FOREIGN KEY (utilisateur_id) REFERENCES Utilisateur(utilisateur_id)
    )`)

  // ✅ MODIFIÉ — ajout de type ENUM('CEM', 'LYCEE')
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

  // ✅ MODIFIÉ — classe devient ENUM('BEM','BAC') + pas de id_etab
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

 // ✅ MODIFIÉ — ajout de id_dataset
  await pool.query(`
    CREATE TABLE IF NOT EXISTS PredictionEtablissement (
      prediction_etab_id INT PRIMARY KEY AUTO_INCREMENT,
      id_etab INT,
      modele_id INT,
      id_dataset INT,
      full_name VARCHAR(200),
      type_examen ENUM('BEM','BAC'),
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

  console.log('✅ Toutes les tables sont créées !')
}

module.exports = createTables