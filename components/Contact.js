import { company, mailUrl, mapUrl, whatsappUrl } from "@/lib/company";
import OpenNow from "./OpenNow";
import QuoteBuilder from "./QuoteBuilder";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div id="contact-details">
          <p className="tag reveal">Contact Us</p>
          <h2 id="contact-title" className="title reveal">Let’s <span>make it.</span></h2>
          <OpenNow />
          <dl>
            <div>
              <dt>Office &amp; factory</dt>
              <dd><a href={`tel:${company.phoneLink}`}>{company.phoneDisplay}</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={mailUrl()}>{company.email}</a><br />
                <a href={`mailto:${company.email2}`}>{company.email2}</a>
              </dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                {company.address.street}, {company.address.area}, {company.address.country}<br />
                <a className="map" href={mapUrl} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps<span className="sr-only"> (new tab)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>Opening hours: {company.hours}<br />Office time: {company.officeTime}</dd>
            </div>
          </dl>
        </div>
        <QuoteBuilder />
      </div>

      {company.whatsapp && (
        <a className="chat" href={whatsappUrl("Hello Tony G. Adegua L.T.D., I would like to make an enquiry.")} target="_blank" rel="noopener noreferrer">
          WhatsApp<span className="sr-only"> (new tab)</span>
        </a>
      )}
    </section>
  );
}
