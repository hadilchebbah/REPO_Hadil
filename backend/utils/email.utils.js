const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  host: 'sandbox.smtp.mailtrap.io',
  port: 2525,
  auth: {
    user: '4d95f1ecb857d9',
    pass: '54e7254492b7ec'
  }
})

const envoyerCodeReinitialisation = async (email, code) => {
  await transporter.sendMail({
    from: '"School App" <noreply@school.com>',
    to: email,
    subject: '🔐 Code de réinitialisation de mot de passe',
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Réinitialisation de votre mot de passe</h2>
        <p>Voici votre code de réinitialisation :</p>
        <h1 style="color: #4F46E5; letter-spacing: 8px;">${code}</h1>
        <p>Ce code expire dans <strong>15 minutes</strong>.</p>
        <p>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
      </div>
    `
  })
}

module.exports = { envoyerCodeReinitialisation }
