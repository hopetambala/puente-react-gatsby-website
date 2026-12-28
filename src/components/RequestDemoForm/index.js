import React, { useState } from "react"
import { Form, Button } from "react-bootstrap"

import { CONTACT_EMAIL, buildDemoMailto } from "./mailto"
import * as styles from "./index.module.scss"

// The site is static, with no server to receive a form post, so submitting
// opens the visitor's email app with the request written out to Puente.
const RequestDemoForm = () => {
  const [opened, setOpened] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    window.location.href = buildDemoMailto({
      name: fields.get("name"),
      email: fields.get("email"),
      message: fields.get("message"),
    })
    setOpened(true)
  }

  return (
    <Form className={styles.requestForm} onSubmit={handleSubmit}>
      <Form.Group controlId="demoName">
        <Form.Label>Name</Form.Label>
        <Form.Control
          type="text"
          name="name"
          autoComplete="name"
          maxLength={100}
          required
        />
      </Form.Group>
      <Form.Group controlId="demoEmail">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          name="email"
          autoComplete="email"
          maxLength={200}
          required
        />
      </Form.Group>
      <Form.Group controlId="demoMessage">
        <Form.Label>What can we do for you?</Form.Label>
        {/* Some email apps cut off mailto links longer than about 2,000 characters. */}
        <Form.Control
          as="textarea"
          name="message"
          rows="4"
          maxLength={1000}
          required
        />
      </Form.Group>
      <p className={styles.help}>
        This opens your email app with the message ready to send. You can also
        write to us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <Button variant="primary" type="submit">
        Write email
      </Button>
      <p className={styles.status} role="status">
        {opened &&
          `Press send in your email app to finish. If it didn't open, email us at ${CONTACT_EMAIL}.`}
      </p>
    </Form>
  )
}

export default RequestDemoForm
