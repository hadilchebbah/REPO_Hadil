const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'project2cp2026@gmail.com',
    pass: 'usci kmrk noew biwy'        // ← voir étape 2
  }
})

const envoyerCodeReinitialisation = async (email, code) => {
  await transporter.sendMail({
    from: '"PrediNajah" <project2cp2026@gmail.com>',
    to: email,
    subject: '🔐 Code de réinitialisation',
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Réinitialisation de votre mot de passe</h2>
        <p>Voici votre code :</p>
        <h1 style="color: #4F46E5; letter-spacing: 8px;">${code}</h1>
        <p>Ce code expire dans <strong>15 minutes</strong>.</p>
      </div>
    `
  })
}

module.exports = { envoyerCodeReinitialisation }