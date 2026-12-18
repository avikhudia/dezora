import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./Verify.css";

function formatDate(value) {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function VerificationRecord({ certificate, onVerifyAnother }) {
  const valid = certificate.status === "Valid";
  const initials = certificate.student_name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <section className="verify-record-section" aria-live="polite">
      <article className="verify-record">
        <div className={`verify-record-banner ${valid ? "is-valid" : "is-revoked"}`}>
          <i className={`bi ${valid ? "bi-patch-check-fill" : "bi-exclamation-triangle-fill"}`} />
          <span>{valid ? "Official record verified" : "This credential has been revoked"}</span>
          <span className="verify-record-banner-ref">Certificate {certificate.certificate_id}</span>
        </div>
        <aside className="verify-record-profile">
          <div className="verify-record-avatar">
            {certificate.student_image_url
              ? <img className="verify-record-photo" src={certificate.student_image_url} alt={`${certificate.student_name} student portrait`} />
              : <span className="verify-record-initials" aria-hidden="true">{initials || "S"}</span>}
            <span className={valid ? "is-valid" : "is-revoked"}>
              <i className={`bi ${valid ? "bi-check-lg" : "bi-x-lg"}`} />
            </span>
          </div>
          <h2>{certificate.student_name}</h2>
          {certificate.city && <span className="verify-record-city"><i className="bi bi-geo-alt-fill" />{certificate.city}</span>}
          <span className="verify-record-student-id">{certificate.student_id}</span>
        </aside>

        <div className="verify-record-details">
          <div className="verify-record-heading">
            <div>
              <span>ENROLLED PROGRAM</span>
              <h3>{certificate.course_name}</h3>
            </div>
            <span className={`verify-record-status ${valid ? "is-valid" : "is-revoked"}`}>
              <i className={`bi ${valid ? "bi-patch-check-fill" : "bi-exclamation-circle-fill"}`} />
              {valid ? "VERIFIED & VALID" : "REVOKED"}
            </span>
          </div>

          <dl className="verify-record-fields">
            <div><dt><i className="bi bi-person" /> Student Name</dt><dd>{certificate.student_name}</dd></div>
            {certificate.guardian_name && <div><dt><i className="bi bi-people" /> Father&apos;s / Guardian Name</dt><dd>{certificate.guardian_name}</dd></div>}
            {certificate.city && <div><dt><i className="bi bi-geo-alt" /> City</dt><dd>{certificate.city}</dd></div>}
            <div><dt><i className="bi bi-fingerprint" /> Student ID / Reg No.</dt><dd className="is-reference">{certificate.student_id}</dd></div>
            <div><dt><i className="bi bi-card-text" /> Certificate Number</dt><dd className="is-reference">{certificate.certificate_id}</dd></div>
            {certificate.batch_name && <div><dt><i className="bi bi-collection" /> Assigned Batch</dt><dd>{certificate.batch_name}</dd></div>}
            <div><dt><i className="bi bi-mortarboard" /> Enrolled Program</dt><dd>{certificate.course_name}</dd></div>
            <div><dt><i className="bi bi-calendar-range" /> Course Duration</dt><dd>{certificate.internship_duration}</dd></div>
            {(certificate.start_date || certificate.end_date) && <div><dt><i className="bi bi-calendar2-week" /> Course Period</dt><dd>{formatDate(certificate.start_date)} – {formatDate(certificate.end_date)}</dd></div>}
            {certificate.training_mode && <div><dt><i className="bi bi-laptop" /> Course Mode</dt><dd>{certificate.training_mode}</dd></div>}
            {certificate.training_mode && <div><dt><i className="bi bi-laptop" /> Training Mode</dt><dd>{certificate.training_mode}</dd></div>}
            {certificate.mentor_name && <div><dt><i className="bi bi-person-workspace" /> Trainer / Course Coordinator</dt><dd>{certificate.mentor_name}</dd></div>}
            {certificate.grade && <div><dt><i className="bi bi-award" /> Grade / Distinction</dt><dd>{certificate.grade}</dd></div>}
            <div><dt><i className="bi bi-calendar-check" /> Issue Date</dt><dd>{formatDate(certificate.issue_date)}</dd></div>
            {certificate.performance && <div className="verify-record-performance"><dt><i className="bi bi-card-text" /> Performance</dt><dd>{certificate.performance}</dd></div>}
            <div><dt><i className="bi bi-shield-check" /> Status &amp; Validity</dt><dd><span className={`verify-record-inline-status ${valid ? "is-valid" : "is-revoked"}`}>{valid ? "Verified and valid" : "Revoked"}</span></dd></div>
            <div><dt><i className="bi bi-building" /> Issuing Authority</dt><dd>Dezora Technologies</dd></div>
          </dl>

          <p className="verify-record-note">
            <i className="bi bi-info-circle-fill" />
            This is an authorized digital credential verification issued directly by Dezora Technologies ERP. For questions or employer reference checks, email info@dezoratechnologies.com.
          </p>
          <button className="verify-another-button" type="button" onClick={onVerifyAnother}>
            <i className="bi bi-search" /> Verify another student
          </button>
        </div>
      </article>
    </section>
  );
}

function Verify() {
  const [searchParams] = useSearchParams();
  const linkedIdentifier = searchParams.get("identifier") || "";
  const [certificateId, setCertificateId] = useState(linkedIdentifier);
  const [certificate, setCertificate] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(Boolean(linkedIdentifier));
  const inputRef = useRef(null);

  const verifyIdentifier = useCallback(async (identifier) => {
    setCertificate(null);
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch(`/api/certificates/verify?identifier=${encodeURIComponent(identifier.trim())}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to verify this certificate.");
      setCertificate(data);
    } catch (error) {
      setMessage(error.message || "Could not reach the verification service.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!linkedIdentifier) return undefined;
    let active = true;
    fetch(`/api/certificates/verify?identifier=${encodeURIComponent(linkedIdentifier.trim())}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to verify this certificate.");
        return data;
      })
      .then((data) => {
        if (active) setCertificate(data);
      })
      .catch((error) => {
        if (active) setMessage(error.message || "Could not reach the verification service.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [linkedIdentifier]);

  function handleSubmit(event) {
    event.preventDefault();
    verifyIdentifier(certificateId);
  }

  function handleVerifyAnother() {
    setCertificate(null);
    setMessage("");
    setCertificateId("");
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => inputRef.current?.focus(), 250);
  }

  return (
    <main className="verify-page">
      <section className="verify-hero">
        <div className="verify-hero-grid" aria-hidden="true" />
        <div className="verify-card">
          <span className="verify-kicker"><i className="bi bi-shield-fill-check" /> Official Dezora Verification System</span>
          <h1>Student &amp; Certificate Verification</h1>
          <p>Enter your Student ID or Certificate Number to instantly verify student enrollment, training credentials, and course completion.</p>
          <form className="verify-form" onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="certificate-id">Student ID or certificate number</label>
            <div className="verify-input-row">
              <i className="bi bi-search verify-search-icon" aria-hidden="true" />
              <input ref={inputRef} id="certificate-id" value={certificateId} onChange={(event) => setCertificateId(event.target.value)} placeholder="Enter Student ID or Certificate Number" required maxLength={80} />
              <button disabled={loading}>{loading ? "Checking…" : "Verify"}</button>
            </div>
          </form>
          {message && <p className="verify-message" role="alert">{message}</p>}
        </div>
      </section>

      {certificate && <VerificationRecord certificate={certificate} onVerifyAnother={handleVerifyAnother} />}

      <section className="verify-features" aria-label="Verification benefits">
        <div className="verify-feature-grid">
          <article className="verify-feature-card">
            <span className="verify-feature-icon"><i className="bi bi-lightning-charge-fill" /></span>
            <h2>Instant Record Lookup</h2>
            <p>Check a certificate against the official Dezora records in seconds.</p>
          </article>
          <article className="verify-feature-card">
            <span className="verify-feature-icon"><i className="bi bi-building-check" /></span>
            <h2>Employer Verification</h2>
            <p>Recruiters and institutions can confirm student and course details online.</p>
          </article>
          <article className="verify-feature-card">
            <span className="verify-feature-icon"><i className="bi bi-patch-check-fill" /></span>
            <h2>Certificate Status</h2>
            <p>View the current status, student ID, course, duration, and issue date.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Verify;
