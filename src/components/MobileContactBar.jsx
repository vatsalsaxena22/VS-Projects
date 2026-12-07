import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function MobileContactBar() {
  return (
    <nav className="mobile-contact-bar" aria-label="Quick contact">
      <a className="main-btn" href="tel:+919956304705">
        <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        className="main-btn btn-white"
        href="https://wa.me/919956304705"
        target="_blank"
        rel="noreferrer"
      >
        <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </nav>
  );
}
