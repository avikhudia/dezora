import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import dezoraLogo from "../assets/Dezora_logo.png";
import DateInput from "../components/DateInput";
import { formatIssueDate } from "../components/dateFormat";
import "./Admin.css";

const emptyForm = {
  student_id: "",
 certificate_id: "",
  student_name: "",
  guardian_name: "",
  city: "",
  course_name: "",
  batch_name: "",
  internship_duration: "",
  start_date: "",
  end_date: "",
  training_mode: "",
  mentor_name: "",
  grade: "",
  performance: "",
  issue_date: "",
};

export const DEFAULT_COURSES = [
  "Web Development",
  "Digital Marketing",
  "Video Editing",
  "Graphic Design",
  "Basic Computer",
  "Typing Course",
  "UI/UX Designing",
  "App Development",
];

function formatReference(value, prefix) {
  const normalized = value.trim().toUpperCase();
  if (!normalized || /^(DT|DZ|DEZ)/.test(normalized)) return normalized;
  return `${prefix}${normalized.replace(/\s+/g, "")}`;
}
function nextSeriesId(values, defaultPrefix, defaultNumber) {
  let maxNum = 0;
  let prefix = defaultPrefix;
  let padLength = String(defaultNumber).length;
  for (const val of values) {
    const match = String(val || "").trim().toUpperCase().match(/^([A-Z]*)(\d+)$/);
    if (match) {
      const num = parseInt(match[2], 10);
      if (num > maxNum) {
        maxNum = num;
        if (match[1]) prefix = match[1];
        padLength = match[2].length;
      }
    }
  }
  const nextNum = maxNum > 0 ? maxNum + 1 : defaultNumber;
  return `${prefix}${String(nextNum).padStart(padLength, "0")}`;
}
async function readResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "The request could not be completed.");
  return data;
}

function AdminLogin({ csrfToken, onSignedIn, busy, setBusy, sessionError = "" }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = await readResponse(await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
        body: JSON.stringify({ username, password }),
      }));
      onSignedIn(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="dz-admin-login-page">
      <section className="dz-admin-login-card">
        <div className="dz-admin-login-mark">
          <img src={dezoraLogo} alt="Dezora Technologies ERP" />
        </div>
        <h1>Dezora Technologies</h1>
        <p className="dz-admin-login-subtitle">Student Management &amp; Academic ERP Portal</p>
        <span className="dz-admin-portal-badge">Administrator Portal</span>
        {(sessionError || error) && <p className="dz-admin-alert" role="alert">{sessionError || error}</p>}
        <form className="dz-admin-login-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-username">Administrator Email or Username</label>
          <div className="dz-admin-login-input"><i className="bi bi-person-fill" /><input id="admin-username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="admin@dezoratechnologies.com" required /></div>
          <label htmlFor="admin-password">Password</label>
          <div className="dz-admin-login-input"><i className="bi bi-lock-fill" /><input id="admin-password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((visible) => !visible)}><i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`} /></button></div>
          <button className="dz-admin-login-submit" type="submit" disabled={busy || !csrfToken}><i className="bi bi-box-arrow-in-right" /> {busy ? "Signing in..." : "Sign In to ERP"}</button>
        </form>
        <Link className="dz-admin-public-link" to="/verify"><i className="bi bi-patch-check-fill" /> Public Student &amp; Certificate Verification Portal <span>→</span></Link>
        <div className="dz-admin-login-divider" />
        <p className="dz-admin-login-copyright">© 2026 Dezora Technologies</p>
      </section>
    </main>
  );
}

function AdminDashboard({ admin, csrfToken, onLogout, onProfileUpdate }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [stats, setStats] = useState({ total: 0, valid: 0, revoked: 0, students: 0 });
  const [records, setRecords] = useState([]);
  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [studentPhoto, setStudentPhoto] = useState(null);
  const [removeStudentPhoto, setRemoveStudentPhoto] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [accountForm, setAccountForm] = useState({ current_password: "", new_username: admin.username, new_password: "", confirm_password: "" });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [removeProfilePhoto, setRemoveProfilePhoto] = useState(false);

  const availableCourses = Array.from(
    new Set([
      ...DEFAULT_COURSES,
      ...courses.map((course) => course.course_name),
      ...(form.course_name ? [form.course_name] : []),
    ])
  ).filter(Boolean);

  const api = useCallback(async (url, options = {}) => {
    const method = options.method || "GET";
    const headers = { ...(options.body ? { "Content-Type": "application/json" } : {}), ...(method === "GET" ? {} : { "X-CSRF-Token": csrfToken }), ...options.headers };
    const response = await fetch(url, { ...options, method, credentials: "same-origin", headers });
    if (response.status === 401) {
      const data = await response.json().catch(() => ({}));
      if (data.error === "Please sign in to continue.") onLogout();
      throw new Error(data.error || "The request could not be completed.");
    }
    return readResponse(response);
  }, [csrfToken, onLogout]);

  const refresh = useCallback(async (search = query) => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("q", search.trim());
    const [dashboard, list, savedCourses] = await Promise.all([
      api("/api/admin/dashboard"),
      api(`/api/admin/certificates?${params.toString()}`),
      api("/api/admin/courses"),
    ]);
    setStats(dashboard.stats);
    setRecords(list);
    setCourses(savedCourses);
  }, [api, query]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      refresh(query).catch((requestError) => setError(requestError.message));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query, refresh]);

  async function applyNextIds() {
    try {
      const ids = await api("/api/admin/next-ids");
      setForm({ ...emptyForm, certificate_id: ids.certificate_id, student_id: ids.student_id });
    } catch {
      setForm({
        ...emptyForm,
        certificate_id: nextSeriesId(records.map((r) => r.certificate_id), "DTB", 1001),
        student_id: nextSeriesId(records.map((r) => r.student_id), "DT", 2026001),
      });
    }
  }

  function resetForm() {
    setStudentPhoto(null);
    setRemoveStudentPhoto(false);
    setEditingId("");
    applyNextIds();
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    if ((form.start_date && !form.end_date) || (!form.start_date && form.end_date)) {
      setError("Enter both the course start date and course end date, or leave both blank.");
      return;
    }
    if (form.start_date && form.end_date && form.start_date > form.end_date) {
      setError("Course end date must be on or after the course start date.");
      return;
    }
    setBusy(true);
    try {
      const url = editingId ? `/api/admin/certificates/${encodeURIComponent(editingId)}` : "/api/admin/certificates";
      const result = await api(url, { method: editingId ? "PUT" : "POST", body: JSON.stringify({ ...form, student_image: studentPhoto?.dataUrl || "", remove_student_image: removeStudentPhoto }) });
      setMessage(result.message);
      resetForm();
      navigate("/admin/students");
      await refresh();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleAddCourse(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = await api("/api/admin/courses", {
        method: "POST",
        body: JSON.stringify({ course_name: courseName }),
      });
      setCourseName("");
      setMessage(result.message);
      await refresh();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteCourse(course) {
    if (!window.confirm(`Delete the course “${course.course_name}”?`)) return;
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const result = await api(`/api/admin/courses/${course.id}`, { method: "DELETE" });
      setMessage(result.message);
      await refresh();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleAccountSave(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (accountForm.new_password && accountForm.new_password !== accountForm.confirm_password) {
      setError("The new password and confirmation do not match.");
      return;
    }
    setBusy(true);
    try {
      const result = await api("/api/admin/account", {
        method: "PUT",
        body: JSON.stringify({
          current_password: accountForm.current_password,
          new_username: accountForm.new_username.trim() === admin.username ? "" : accountForm.new_username.trim(),
          new_password: accountForm.new_password,
        }),
      });
      onProfileUpdate({ ...admin, ...result.admin });
      setAccountForm({ current_password: "", new_username: result.admin.username, new_password: "", confirm_password: "" });
      setMessage(result.message);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleProfilePhotoSave(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const result = await api("/api/admin/profile", {
        method: "PUT",
        body: JSON.stringify({ profile_image: profilePhoto?.dataUrl || "", remove_profile_image: removeProfilePhoto }),
      });
      onProfileUpdate({ ...admin, profile_image_url: result.profile_image_url });
      setProfilePhoto(null);
      setRemoveProfilePhoto(false);
      setMessage(result.message);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  function editRecord(record) {
    setEditingId(record.certificate_id);
    setStudentPhoto(null);
    setRemoveStudentPhoto(false);
    setForm({
      certificate_id: record.certificate_id,
      student_id: record.student_id,
      student_name: record.student_name,
      guardian_name: record.guardian_name || "",
      city: record.city || "",
      course_name: record.course_name,
      batch_name: record.batch_name || "",
      internship_duration: record.internship_duration,
      start_date: record.start_date || "",
      end_date: record.end_date || "",
      training_mode: record.training_mode || "",
      mentor_name: record.mentor_name || "",
      grade: record.grade || "",
      performance: record.performance || "",
      issue_date: record.issue_date,
    });
    navigate("/admin/students/new");
  }

  async function deleteRecord(record) {
    if (!window.confirm(`Delete the certificate for ${record.student_name} (${record.certificate_id})? This cannot be undone.`)) return;
    setError("");
    setMessage("");
    try {
      const result = await api(`/api/admin/certificates/${encodeURIComponent(record.certificate_id)}`, { method: "DELETE" });
      setMessage(result.message);
      await refresh();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function toggleStatus(record) {
    setError("");
    setMessage("");
    try {
      const status = record.status === "Valid" ? "Revoked" : "Valid";
      const result = await api(`/api/admin/certificates/${encodeURIComponent(record.certificate_id)}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setMessage(result.message);
      await refresh();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  const firstLetter = (admin.username || "A").slice(0, 1).toUpperCase();
  const currentPath = location.pathname;
  const isDashboard = currentPath === "/admin" || currentPath === "/admin/dashboard";
  const isStudents = currentPath === "/admin/students";
  const isStudentForm = currentPath === "/admin/students/new";
  const isCourses = currentPath === "/admin/courses";
  const isSettings = currentPath === "/admin/settings";
  const pageTitle = isDashboard ? `Welcome back, ${admin.username}` : isStudents ? "Students & Certificates" : isStudentForm ? (editingId ? "Edit Student Record" : "Add Student") : isCourses ? "Courses" : "Account Settings";
  const pageDescription = isDashboard ? "Student Management & Certificate Operations · Dezora Technologies" : isStudents ? "Search and manage every student certificate record." : isStudentForm ? "Enter student details and issue a verifiable certificate." : isCourses ? "Manage the courses available for student records." : "Update the username and password used to sign in to the admin portal.";

  useEffect(() => {
    if (currentPath === "/admin" || currentPath === "/admin/login") navigate("/admin/dashboard", { replace: true });
  }, [currentPath, navigate]);
  useEffect(() => {
    if (!isStudentForm || editingId) return undefined;
    let active = true;
    api("/api/admin/next-ids")
      .then((ids) => {
        if (!active) return;
        setForm((current) => {
          if (current.certificate_id || current.student_id) return current;
          return { ...current, certificate_id: ids.certificate_id, student_id: ids.student_id };
        });
      })
      .catch(() => {
        if (!active) return;
        setForm((current) => {
          if (current.certificate_id || current.student_id) return current;
          return {
            ...current,
            certificate_id: nextSeriesId(records.map((r) => r.certificate_id), "DTB", 1001),
            student_id: nextSeriesId(records.map((r) => r.student_id), "DT", 2026001),
          };
        });
      });
    return () => { active = false; };
  }, [isStudentForm, editingId, records, api]);
  return (
    <main className="dz-admin-shell">
      <aside className="dz-admin-sidebar">
        <Link className="dz-admin-brand" to="/admin/dashboard">
          <span className="dz-admin-brand-mark">
            <img src={dezoraLogo} alt="Dezora Technologies" />
          </span>
          <span><strong>DEZORA</strong><small>ERP &amp; ACADEMIC MANAGEMENT</small></span>
        </Link>
        <nav className="dz-admin-nav" aria-label="Admin navigation">
          <p>Academic Portal</p>
          <Link className={isDashboard ? "is-active" : ""} to="/admin/dashboard"><i className="bi bi-grid-fill" />Dashboard</Link>
          <Link className={isStudents ? "is-active" : ""} to="/admin/students"><i className="bi bi-mortarboard-fill" />View Students</Link>
          <Link className={isStudentForm ? "is-active" : ""} to="/admin/students/new" onClick={resetForm}><i className="bi bi-person-plus-fill" />Add Student</Link>
          <Link className={isCourses ? "is-active" : ""} to="/admin/courses"><i className="bi bi-journals" />Courses</Link>
          <Link className={isSettings ? "is-active" : ""} to="/admin/settings"><i className="bi bi-gear-fill" />Account Settings</Link>
          <p>Public</p>
          <Link to="/verify"><i className="bi bi-shield-check" />Verify Certificate</Link>
        </nav>
        <div className="dz-admin-sidebar-account"><span className="dz-admin-avatar">{admin.profile_image_url ? <img src={admin.profile_image_url} alt="Administrator profile" /> : firstLetter}</span><span><strong>{admin.username}</strong><small>Administrator</small></span><button type="button" aria-label="Log out" onClick={onLogout}><i className="bi bi-box-arrow-right" /></button></div>
      </aside>

      <div className="dz-admin-main">
        <header className="dz-admin-topbar">
          <Link className="dz-admin-mobile-brand" to="/admin/dashboard">
            <img src={dezoraLogo} alt="Dezora ERP" style={{ height: "26px", width: "auto", marginRight: "8px", verticalAlign: "middle" }} />
            DEZORA <span>ERP</span>
          </Link>
          <label className="dz-admin-search"><i className="bi bi-search" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Quick search certificates..." aria-label="Search certificate records" /></label>
          <div className="dz-admin-top-profile"><span className="dz-admin-avatar">{admin.profile_image_url ? <img src={admin.profile_image_url} alt="Administrator profile" /> : firstLetter}</span><span><strong>{admin.username}</strong><small><i className="bi bi-shield-check" /> Administrator</small></span><button type="button" onClick={onLogout}>Log out</button></div>
        </header>

        <div className="dz-admin-content" id="dashboard">
          <div className="dz-admin-welcome"><h1>{pageTitle}{isDashboard && <span aria-hidden="true"> 👋</span>}</h1><p>{pageDescription}</p></div>
          <div className="dz-admin-actions">{isDashboard && <><Link className="is-primary" to="/admin/students/new" onClick={resetForm}><i className="bi bi-person-plus-fill" />Add Student</Link><Link to="/admin/students"><i className="bi bi-people-fill" />View Students</Link><Link to="/admin/courses"><i className="bi bi-journals" />Manage Courses</Link><Link to="/verify"><i className="bi bi-patch-check-fill" />Public Verification</Link></>}</div>
          {error && <div className="dz-admin-feedback is-error" role="alert">{error}</div>}
          {message && <div className="dz-admin-feedback is-success" role="status">{message}</div>}

          {isDashboard && <section className="dz-admin-stat-grid" aria-label="Certificate summary">
            <article className="dz-admin-stat-card"><div className="dz-admin-stat-label">Total Certificates <span><i className="bi bi-mortarboard-fill" /></span></div><strong>{stats.total}</strong><small>All records in your database</small></article>
            <article className="dz-admin-stat-card is-green"><div className="dz-admin-stat-label">Valid Certificates <span><i className="bi bi-patch-check-fill" /></span></div><strong>{stats.valid}</strong><small>Currently verifiable</small></article>
            <article className="dz-admin-stat-card is-blue"><div className="dz-admin-stat-label">Students <span><i className="bi bi-people-fill" /></span></div><strong>{stats.students}</strong><small>Unique student IDs</small></article>
            <article className="dz-admin-stat-card is-red"><div className="dz-admin-stat-label">Revoked <span><i className="bi bi-exclamation-octagon-fill" /></span></div><strong>{stats.revoked}</strong><small>Records marked revoked</small></article>
          </section>}

          {isCourses && <section className="dz-admin-panel dz-admin-course-panel dz-admin-page-panel" id="courses">
            <div className="dz-admin-panel-heading"><div><h2>Courses</h2><p>Add courses here to make them available on student certificate records.</p></div><span>{courses.length} saved</span></div>
            <form className="dz-admin-course-form" onSubmit={handleAddCourse}>
              <label htmlFor="admin-course-name">Course name</label>
              <input id="admin-course-name" required maxLength={160} value={courseName} onChange={(event) => setCourseName(event.target.value)} placeholder="For example, Full Stack Web Development" />
              <button type="submit" disabled={busy}><i className="bi bi-plus-circle" /> Add Course</button>
            </form>
            <div className="dz-admin-course-list" aria-label="Saved courses">
              {courses.length ? courses.map((course) => <div className="dz-admin-course-item" key={course.id}><span><i className="bi bi-journal-bookmark-fill" />{course.course_name}</span><button type="button" disabled={busy} aria-label={`Delete ${course.course_name}`} title="Delete course" onClick={() => deleteCourse(course)}><i className="bi bi-trash3" /></button></div>) : <p>No courses yet. Add the first course above.</p>}
            </div>
          </section>}

          {(isStudents || isDashboard) && <div className="dz-admin-panels dz-admin-list-page">
            <section className="dz-admin-panel" id="certificates">
              <div className="dz-admin-panel-heading"><div><h2>{isDashboard ? "Recent Student Records" : "All Students"}</h2><p>{isDashboard ? "Latest student certificate entries" : "Search, edit, revoke, restore, or delete records"}</p></div><span>{records.length} shown</span></div>
              <div className="dz-admin-table-wrap"><table><thead><tr><th>Certificate No.</th><th>Student ID</th><th>Student</th><th>Course</th><th>Issue Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                {(isDashboard ? records.slice(0, 6) : records).map((record) => <tr key={record.certificate_id}><td>{record.certificate_id}</td><td>{record.student_id}</td><td>{record.student_name}</td><td>{record.course_name}</td><td>{formatIssueDate(record.issue_date)}</td><td><span className={`dz-admin-status ${record.status === "Valid" ? "is-valid" : "is-revoked"}`}>{record.status}</span></td><td><div className="dz-admin-row-actions"><button type="button" onClick={() => editRecord(record)}>Edit</button><button type="button" className={record.status === "Valid" ? "is-revoke" : "is-restore"} onClick={() => toggleStatus(record)}>{record.status === "Valid" ? "Revoke" : "Restore"}</button><button type="button" className="is-delete" onClick={() => deleteRecord(record)}>Delete</button></div></td></tr>)}
                {!records.length && <tr><td colSpan="7" className="dz-admin-empty">{query ? "No records match that search." : "No certificates yet. Add the first student record using the form."}</td></tr>}
              </tbody></table></div>
            </section>
          </div>}

          {isStudentForm && <section className="dz-admin-panel dz-admin-page-panel" id="certificate-form">
              <div className="dz-admin-panel-heading"><div><h2 id="form-heading">{editingId ? "Edit Certificate" : "Add Student Certificate"}</h2><p>Enter the student's certificate details</p></div>{editingId && <button className="dz-admin-cancel" type="button" onClick={resetForm}>Cancel edit</button>}</div>
              <form className="dz-admin-form" id="admin-certificate-form" onSubmit={handleSave}>
                <div className="dz-admin-form-grid">
                 <label>Student Reg. ID No.<input required maxLength={80} value={form.student_id} onChange={(event) => setForm({ ...form, student_id: event.target.value })} onBlur={() => setForm((current) => ({ ...current, student_id: formatReference(current.student_id, "DT") }))} placeholder="DT2026127" /></label>
                  <label>Student name<input required maxLength={160} value={form.student_name} onChange={(event) => setForm({ ...form, student_name: event.target.value })} /></label>
<label>Certificate No.<input required maxLength={80} value={form.certificate_id} onChange={(event) => setForm({ ...form, certificate_id: event.target.value })} onBlur={() => setForm((current) => ({ ...current, certificate_id: formatReference(current.certificate_id, "DTB") }))} placeholder="DTB1027" /></label>
                  <div className="dz-admin-photo-field dz-admin-form-full">
                    <label htmlFor="student-photo">Student photo <span>Optional · JPG, PNG or WebP · up to 4 MB</span></label>
                    <div className="dz-admin-photo-control">
                      <div className="dz-admin-photo-preview">
                        {(studentPhoto?.dataUrl || (!removeStudentPhoto && editingId && records.find((record) => record.certificate_id === editingId)?.student_image_url))
                          ? <img src={studentPhoto?.dataUrl || records.find((record) => record.certificate_id === editingId)?.student_image_url} alt="Student photo preview" />
                          : <i className="bi bi-person-bounding-box" aria-hidden="true" />}
                      </div>
                      <div className="dz-admin-photo-actions">
                        <input id="student-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (!file) return;
                          if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 4 * 1024 * 1024) {
                            setError("Choose a JPG, PNG, or WebP image smaller than 4 MB.");
                            event.target.value = "";
                            return;
                          }
                          setError("");
                          setRemoveStudentPhoto(false);
                          const reader = new FileReader();
                          reader.onload = () => setStudentPhoto({ dataUrl: String(reader.result), name: file.name });
                          reader.onerror = () => setError("The selected image could not be read. Please try another file.");
                          reader.readAsDataURL(file);
                        }} />
                        <small>{studentPhoto?.name || "Choose a clear student portrait. It appears on public verification."}</small>
                        {(studentPhoto || (editingId && records.find((record) => record.certificate_id === editingId)?.student_image_url)) && <button className="dz-admin-photo-remove" type="button" onClick={() => { setStudentPhoto(null); setRemoveStudentPhoto(true); }}>Remove photo</button>}
                      </div>
                    </div>
                  </div>
                  <label>Father&apos;s / Guardian name<input maxLength={160} value={form.guardian_name} onChange={(event) => setForm({ ...form, guardian_name: event.target.value })} placeholder="Optional" /></label>
                  <label>City<input maxLength={120} value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} placeholder="Optional" /></label>
                  <label>Course / internship<select required value={form.course_name} onChange={(event) => setForm({ ...form, course_name: event.target.value })}><option value="">Choose a saved course</option>{availableCourses.map((courseName) => <option key={courseName} value={courseName}>{courseName}</option>)}</select></label>
                  <label>Course Duration<input required maxLength={120} value={form.internship_duration} onChange={(event) => setForm({ ...form, internship_duration: event.target.value })} placeholder="2 Month (120 Hours)" /></label>
                  <label>Course Start Date<DateInput required={!editingId} value={form.start_date} onChange={(start_date) => setForm({ ...form, start_date })} /></label>
                  <label>Course End Date<DateInput required={!editingId} value={form.end_date} onChange={(end_date) => setForm({ ...form, end_date })} /></label>
                  <label>Course Mode<select required={!editingId} value={form.training_mode} onChange={(event) => setForm({ ...form, training_mode: event.target.value })}><option value="">Select course mode</option><option value="Offline">Offline</option><option value="Online">Online</option><option value="Hybrid">Hybrid</option></select></label>
                  <label>Issue Date<DateInput required value={form.issue_date} onChange={(issue_date) => setForm({ ...form, issue_date })} /></label>
                  <label className="dz-admin-form-full">Performance / Training Details<textarea maxLength={3000} rows={4} value={form.performance} onChange={(event) => setForm({ ...form, performance: event.target.value })} placeholder="Describe the internship work or skills completed" /></label>
                </div>
                <div className="dz-admin-form-actions"><Link className="dz-admin-cancel-link" to="/admin/students" onClick={resetForm}>Cancel</Link><button className="dz-admin-save" type="submit" disabled={busy}><i className={`bi ${editingId ? "bi-check2-circle" : "bi-plus-circle"}`} />{busy ? "Saving..." : editingId ? "Save Changes" : "Save Student Record"}</button></div>
              </form>
            </section>}

          {isSettings && <section className="dz-admin-panel dz-admin-page-panel dz-admin-settings-panel">
            <div className="dz-admin-panel-heading"><div><h2>Administrator Login</h2><p>Change your username, password, or both. Your current password is required to confirm.</p></div><span><i className="bi bi-shield-lock-fill" /> Secure</span></div>
            <div className="dz-admin-profile-photo-section">
              <div><h3>Admin profile photo</h3><p>This photo appears beside your name in the admin panel.</p></div>
              <form className="dz-admin-profile-photo-form" onSubmit={handleProfilePhotoSave}>
                <div className="dz-admin-profile-photo-preview">
                  {(profilePhoto?.dataUrl || (!removeProfilePhoto && admin.profile_image_url))
                    ? <img src={profilePhoto?.dataUrl || admin.profile_image_url} alt="Admin profile preview" />
                    : <span>{firstLetter}</span>}
                </div>
                <div className="dz-admin-profile-photo-controls">
                  <input aria-label="Choose admin profile photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 4 * 1024 * 1024) {
                      setError("Choose a JPG, PNG, or WebP profile image smaller than 4 MB.");
                      event.target.value = "";
                      return;
                    }
                    setError("");
                    setRemoveProfilePhoto(false);
                    const reader = new FileReader();
                    reader.onload = () => setProfilePhoto({ dataUrl: String(reader.result), name: file.name });
                    reader.onerror = () => setError("The selected profile image could not be read. Please try another file.");
                    reader.readAsDataURL(file);
                  }} />
                  <small>{profilePhoto?.name || "JPG, PNG, or WebP · up to 4 MB"}</small>
                  <div className="dz-admin-profile-photo-actions">
                    <button className="dz-admin-profile-save" type="submit" disabled={busy || (!profilePhoto && !removeProfilePhoto)}>{busy ? "Saving..." : "Save Photo"}</button>
                    {(admin.profile_image_url || profilePhoto) && <button className="dz-admin-photo-remove" type="button" onClick={() => { setProfilePhoto(null); setRemoveProfilePhoto(true); }}>Remove photo</button>}
                  </div>
                </div>
              </form>
            </div>
            <form className="dz-admin-settings-form" onSubmit={handleAccountSave}>
              <div className="dz-admin-settings-current"><span className="dz-admin-avatar">{admin.profile_image_url ? <img src={admin.profile_image_url} alt="Administrator profile" /> : firstLetter}</span><div><small>Signed in as</small><strong>{admin.username}</strong></div></div>
              <label>Administrator username<input autoComplete="username" minLength={3} maxLength={80} required value={accountForm.new_username} onChange={(event) => setAccountForm({ ...accountForm, new_username: event.target.value })} /></label>
              <p className="dz-admin-settings-help">Keep the current username to change only your password.</p>
              <div className="dz-admin-settings-divider"><span>Password update</span></div>
              <label>Current password<input type="password" autoComplete="current-password" required value={accountForm.current_password} onChange={(event) => setAccountForm({ ...accountForm, current_password: event.target.value })} placeholder="Confirm your current password" /></label>
              <label>New password <span className="dz-admin-optional">(leave blank to keep current)</span><input type="password" autoComplete="new-password" minLength={8} maxLength={128} value={accountForm.new_password} onChange={(event) => setAccountForm({ ...accountForm, new_password: event.target.value })} placeholder="At least 8 characters" /></label>
              <label>Confirm new password<input type="password" autoComplete="new-password" minLength={8} maxLength={128} value={accountForm.confirm_password} onChange={(event) => setAccountForm({ ...accountForm, confirm_password: event.target.value })} placeholder="Re-enter new password" /></label>
              <button className="dz-admin-save" type="submit" disabled={busy}><i className="bi bi-shield-check" />{busy ? "Updating login..." : "Update Login Details"}</button>
            </form>
          </section>}
        </div>
      </div>
    </main>
  );
}

export default function Admin() {
  const navigate = useNavigate();
  const [csrfToken, setCsrfToken] = useState("");
  const [admin, setAdmin] = useState(undefined);
  const [busy, setBusy] = useState(false);
  const [sessionError, setSessionError] = useState("");

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/session", { credentials: "same-origin" })
      .then(readResponse)
      .then((data) => {
        if (!alive) return;
        setCsrfToken(data.csrfToken);
        setAdmin(data.admin || null);
      })
      .catch(() => {
        if (!alive) return;
        setAdmin(null);
        setSessionError("The admin service is unavailable. Refresh the page and try again.");
      });
    return () => { alive = false; };
  }, []);

  function signIn(data) {
    setAdmin(data.admin);
    setCsrfToken(data.csrfToken);
      navigate("/admin/dashboard", { replace: true });
  }

  async function signOut() {
    setBusy(true);
    try {
      await readResponse(await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRF-Token": csrfToken },
      }));
    } catch {
      // The session may already be gone. Leave the portal either way.
    } finally {
      setAdmin(null);
      setCsrfToken("");
      setBusy(false);
      navigate("/admin/login", { replace: true, state: { loggedOut: true } });
    }
  }

  if (admin === undefined) return <main className="dz-admin-loading"><span className="spinner-border" role="status" /><span>Loading admin portal...</span></main>;
  if (!admin) return <AdminLogin csrfToken={csrfToken} onSignedIn={signIn} busy={busy} setBusy={setBusy} sessionError={sessionError} />;
  return <AdminDashboard admin={admin} csrfToken={csrfToken} onLogout={signOut} onProfileUpdate={setAdmin} />;
}
