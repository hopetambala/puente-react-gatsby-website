import React from 'react'
import {
  Link, useStaticQuery, graphql
} from "gatsby"
import Form from 'react-bootstrap/Form'

// Component/Icon Imports
import Logo from '../logo'
import { Icon } from 'react-icons-kit'
import { facebook } from 'react-icons-kit/fa/facebook'
import { instagram } from 'react-icons-kit/fa/instagram'
import { youtubePlay } from 'react-icons-kit/fa/youtubePlay'
import { linkedin } from 'react-icons-kit/fa/linkedin'

// Style Imports
import '../../styles/styles.scss'
import * as footerStyles from './index.module.scss'

// Mailchimp's standard embedded-form endpoint for the Puente audience. The
// JSONP endpoint (/subscribe/post-json) that gatsby-plugin-mailchimp called
// now returns 404 for this audience, so sign-ups silently failed.
const MAILCHIMP_ACTION =
  'https://puente-dr.us18.list-manage.com/subscribe/post?u=a315d09ff9101146e276cb12a&id=af3190932c'
// Hidden bot trap Mailchimp expects on embedded forms; real people leave it empty.
const MAILCHIMP_HONEYPOT = 'b_a315d09ff9101146e276cb12a_af3190932c'

const Footer = () => {
  const data = useStaticQuery(
    graphql`
    query{
      contentfulFooter{
        title
        badgetGallery {
          title
          resize (height: 100) {
            src
          }
        }
      }
    }
  `)

  const badges = data.contentfulFooter.badgetGallery;
  const badge = badges[badges.length - 1]
    return (
      <footer className={footerStyles.footer}>
        <div className={footerStyles.footerMain}>
          <div className={footerStyles.section}>
            <Link to="/">
              <Logo className={footerStyles.logo} />
            </Link>
            <p>
              Puente is a 501(c)(3) nonprofit corporation fueled by
              forward-thinking, passionate individuals. Founded in 2018, and
              based in Constanza, Dominican Republic, with offices in Indiana.
            </p>
            <div>
              {badges && <img alt={badge.title} src={badge.resize.src} />}
            </div>
          </div>
          <div className={footerStyles.section}>
            <nav>
              <ul className={footerStyles.navList}>
                <h1>Menu</h1>
                <li>
                  <Link className={footerStyles.navItem} to="/about">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link className={footerStyles.navItem} to="/technology">
                    Our Technology
                  </Link>
                </li>
                <li>
                  <Link className={footerStyles.navItem} to="/model">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link className={footerStyles.navItem} to="/volunteer">
                    Get Involved
                  </Link>
                </li>
                <li>
                  <Link className={footerStyles.navItem} to="/news">
                    News
                  </Link>
                </li>
                <li>
                  <Link className={footerStyles.navItem} to="/merchandise">
                    Merchandise
                  </Link>
                </li>
                <li>
                  <Link className={footerStyles.navItem} to="/donate">
                    Donate
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className={footerStyles.section}>
            <h1>Contact</h1>
            <h2>Address:</h2>
            <p>51181 Whitewater Ln.</p>
            <p>South Bend, IN</p>
            <p>46628</p>
            <h2>Phone:</h2>
            <p>1-574-302-7756</p>
            <div className={footerStyles.icons}>
              <a
                aria-label="facebook"
                href="https://www.facebook.com/puentedr/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={25} icon={facebook} />
              </a>
              <a
                aria-label="instagram"
                href="https://www.instagram.com/puentedr/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={25} icon={instagram} />
              </a>
              <a
                aria-label="youtube"
                href="https://www.youtube.com/channel/UCDcD_DYPeLt4NZdVwKX8gDw"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={25} icon={youtubePlay} />
              </a>
              <a
                aria-label="linkedin"
                href="https://www.linkedin.com/company/18499313/admin/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={25} icon={linkedin} />
              </a>
            </div>
          </div>
          <div className={footerStyles.section}>
            <h1>Newsletter Sign-Up</h1>
            <Form action={MAILCHIMP_ACTION} method="post" target="_blank">
              <div className={footerStyles.newsletter}>
                <Form.Control
                  size="sm"
                  className={footerStyles.input}
                  type="text"
                  name="FNAME"
                  autoComplete="given-name"
                  aria-label="First name"
                  placeholder={"First Name"}
                />
                <Form.Control
                  size="sm"
                  className={footerStyles.input}
                  type="text"
                  name="LNAME"
                  autoComplete="family-name"
                  aria-label="Last name"
                  placeholder={"Last Name"}
                />
                <Form.Control
                  size="sm"
                  className={footerStyles.input}
                  type="email"
                  name="EMAIL"
                  autoComplete="email"
                  aria-label="Email"
                  placeholder={"Enter email..."}
                  required
                />
                <div aria-hidden="true" className={footerStyles.honeypot}>
                  <input type="text" name={MAILCHIMP_HONEYPOT} tabIndex={-1} defaultValue="" />
                </div>
                <button type="submit" className={footerStyles.button}>
                  <p>Sign Up</p>
                </button>
              </div>
            </Form>
          </div>
        </div>
        <div className={footerStyles.tos}>
          <Link className={footerStyles.tosText} to="/terms-of-service">
            Terms of Service
          </Link>
          <Link className={footerStyles.tosText} to="/acceptable-use">
            Acceptable Use
          </Link>
          <Link className={footerStyles.tosTextLast} to="/privacy-policy">
            Privacy Policy
          </Link>
        </div>
      </footer>
    );
}

export default Footer