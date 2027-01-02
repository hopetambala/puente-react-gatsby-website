export const CONTACT_EMAIL = "info@puente-dr.org"

export const buildDemoMailto = ({ name, email, message }) => {
  const subject = `Website message from ${name.trim()}`
  const body = [
    message.trim().replace(/\r?\n/g, "\r\n"),
    "",
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
  ].join("\r\n")

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`
}
