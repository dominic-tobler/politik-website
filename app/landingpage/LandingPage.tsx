import { Link } from 'react-router';
import styles from './LandingPage.module.css';
import portrait from "/portrait-rot.jpg"
import spLogo from '/sp-logo-weiss.svg';

const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/GQ8Xs3mvbby8PCHNBhRheB?s=cl&p=i&iam=2";

export default function LandingPage() {
  return (
    <main className={styles.page}>
      <section className={styles.content}>
        <div className={styles.message}>
          <p className={styles.electionPill}>
            <span className={styles.dot} aria-hidden="true" />
            Kantonsratswahlen · 4. April 2027
          </p>

          <h1 className={styles.name}>
            Dominic
            <br />
            Tobler
          </h1>

          <p className={styles.claim}>
            in den Kantonsrat für den <span className={styles.accent}>Bezirk Meilen</span>.
          </p>

          <p className={styles.slogan}>
            Für ein soziales Zürich
            <svg width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Herz">
              <path
                d="M12 21s-7.5-4.6-9.8-9.3C.6 8.4 2.5 4.5 6.3 4.5c2.2 0 3.9 1.3 4.7 2.8h2c.8-1.5 2.5-2.8 4.7-2.8 3.8 0 5.7 3.9 4.1 7.2C19.5 16.4 12 21 12 21z"
                fill="#E4022A"
              />
            </svg>
          </p>

          <nav className={styles.ctaRow} aria-label="Mehr erfahren">
            <div className={styles.ctaItem}>
              <Link to="/positionen" className={styles.ctaPrimary}>
                Meine Positionen
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <span className={styles.ctaCaption}>Werte, Ziele &amp; Überzeugungen</span>
            </div>
            <div className={styles.ctaItem}>
              <Link to="/ueber-mich" className={styles.ctaSecondary}>
                Mich kennenlernen
              </Link>
              <span className={styles.ctaCaption}>Werdegang &amp; Engagement</span>
            </div>
          </nav>
        </div>

        <div className={styles.cards}>
          <Link to="/spenden" className={styles.card}>
            <span className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E4022A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13.5 19.5 12 21l-7-7c-1.5-1.45-3-3.2-3-5.5A5.5 5.5 0 0 1 7.5 3c1.76 0 3 .5 4.5 2 1.5-1.5 2.74-2 4.5-2a5.5 5.5 0 0 1 5.17 7.23" />
                <path d="M15 15h6" />
                <path d="M18 12v6" />
              </svg>
            </span>
            <span className={styles.cardText}>
              <span className={styles.cardTitle}>Spenden</span>
              <span className={styles.cardSubtitle}>Dankbar für jeden Betrag</span>
            </span>
          </Link>

          <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer" className={styles.card}>
            <span className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E4022A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                <path d="M8 12h.01M12 12h.01M16 12h.01" />
              </svg>
            </span>
            <span className={styles.cardText}>
              <span className={styles.cardTitle}>Aktiv werden</span>
              <span className={styles.cardSubtitle}>Jetzt WhatsApp-Gruppe beitreten</span>
            </span>
          </a>
        </div>
      </section>

      <section className={styles.visual}>
        <img className={styles.portrait} src={portrait} alt="Porträt von Dominic Tobler" />
        <img className={styles.logo} src={spLogo} alt="SP Sozialdemokratische Partei" />
        <div className={styles.sticker}>
          <span className={styles.stickerDate}>Am 4. April</span>
          <span className={styles.stickerList}>SP-Liste</span>
          <span className={styles.stickerAction}>wählen</span>
        </div>
      </section>
    </main>
  );
}
