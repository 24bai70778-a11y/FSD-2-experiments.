import { useState, useRef, lazy, Suspense } from "react";
import { useDispatch } from "react-redux";
import { validatePost, platformLimits, platformMeta } from "./validationStrategy";
import { saveDraft } from "../features/drafts/draftsSlice";
import DraftList from "./DraftList";
import FilterBar from "./FilterBar";
import "./PostComposer.css";

// Code-split: Analytics and Calendar are only downloaded when the user
// actually opens those tabs, not on initial page load
const AnalyticsDashboard = lazy(() => import("./AnalyticsDashboard"));
const CalendarView = lazy(() => import("./CalendarView"));

function PostComposer() {
  const dispatch = useDispatch();

  // Kept as local component state on purpose: this is transient, in-progress
  // input that only this component cares about. Putting it in Redux would
  // trigger every connected component to re-render on each keystroke.
  const [platform, setPlatform] = useState("twitter");
  const [content, setContent] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [posting, setPosting] = useState(false);
  const [posted, setPosted] = useState(false);
  const [view, setView] = useState("compose"); // compose | analytics | calendar
  const fileInputRef = useRef(null);

  const result = validatePost(content, platform, attachments);
  const limit = platformLimits[platform];
  const meta = platformMeta[platform];
  const usedRatio = Math.min(content.length / limit, 1);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);
    const mapped = files.map((f) => ({
      name: f.name,
      isImage: f.type.startsWith("image/"),
      url: URL.createObjectURL(f),
    }));
    setAttachments((prev) => [...prev, ...mapped]);
    e.target.value = "";
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveDraft = async () => {
    // dispatch returns a promise for the thunk's lifecycle (pending -> fulfilled)
    await dispatch(saveDraft({ platform, content, attachments: attachments.length }));
    setContent("");
    setAttachments([]);
  };

  const handlePost = () => {
    if (!result.isValid) return;
    setPosting(true);
    setTimeout(() => {
      setPosting(false);
      setPosted(true);
      setContent("");
      setAttachments([]);
      setTimeout(() => setPosted(false), 2000);
    }, 900);
  };

  return (
    <div className="composer-page" style={{ "--accent-gradient": meta.gradient, "--accent-color": meta.color }}>
      <div className="composer-card">
        <header className="composer-header">
          <h1>Compose</h1>
          <p className="composer-sub">One draft, every platform.</p>
        </header>

        <nav className="view-tabs">
          <button className={view === "compose" ? "active" : ""} onClick={() => setView("compose")}>
            Compose
          </button>
          <button className={view === "analytics" ? "active" : ""} onClick={() => setView("analytics")}>
            Analytics
          </button>
          <button className={view === "calendar" ? "active" : ""} onClick={() => setView("calendar")}>
            Calendar
          </button>
        </nav>

        {view === "compose" && (
          <>
            <div className="platform-tabs">
              {Object.keys(platformMeta).map((key) => (
                <button
                  key={key}
                  className={`platform-tab ${platform === key ? "active" : ""}`}
                  style={platform === key ? { background: platformMeta[key].gradient } : {}}
                  onClick={() => setPlatform(key)}
                >
                  {platformMeta[key].label}
                </button>
              ))}
            </div>

            <div className="editor-shell">
              <textarea
                className="editor"
                placeholder={`What's happening on ${meta.label}?`}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />

              {attachments.length > 0 && (
                <div className="attachment-strip">
                  {attachments.map((a, i) => (
                    <div className="attachment-chip" key={i}>
                      {a.isImage ? <img src={a.url} alt={a.name} /> : <div className="file-icon">📎</div>}
                      <span className="attachment-name">{a.name}</span>
                      <button className="remove-chip" onClick={() => removeAttachment(i)}>×</button>
                    </div>
                  ))}
                </div>
              )}

              <div className="editor-footer">
                <button className="attach-btn" onClick={() => fileInputRef.current.click()}>
                  📎 Attach files
                </button>
                <input type="file" multiple ref={fileInputRef} onChange={handleFiles} style={{ display: "none" }} />

                <div className="char-meter">
                  <svg width="30" height="30" viewBox="0 0 30 30">
                    <circle cx="15" cy="15" r="12" className="ring-track" />
                    <circle
                      cx="15"
                      cy="15"
                      r="12"
                      className="ring-fill"
                      style={{
                        strokeDasharray: 2 * Math.PI * 12,
                        strokeDashoffset: 2 * Math.PI * 12 * (1 - usedRatio),
                        stroke: usedRatio >= 1 ? "#ff4d4f" : meta.color,
                      }}
                    />
                  </svg>
                  <span className={content.length > limit ? "char-count over" : "char-count"}>
                    {content.length}/{limit}
                  </span>
                </div>
              </div>
            </div>

            {!result.isValid && content.length > 0 && <p className="error-text">{result.error}</p>}

            <div className="action-row">
              <button className="ghost-btn" onClick={handleSaveDraft} disabled={!content && attachments.length === 0}>
                Save draft
              </button>
              <button className="post-btn" disabled={!result.isValid || posting} onClick={handlePost}>
                {posting ? "Posting…" : posted ? "Posted ✓" : `Post to ${meta.label}`}
              </button>
            </div>

            <hr className="divider" />
            <h3 className="drafts-title">Saved drafts</h3>
            <FilterBar />
            <DraftList />
          </>
        )}

        {view === "analytics" && (
          <Suspense fallback={<p className="empty-text">Loading analytics…</p>}>
            <AnalyticsDashboard />
          </Suspense>
        )}

        {view === "calendar" && (
          <Suspense fallback={<p className="empty-text">Loading calendar…</p>}>
            <CalendarView />
          </Suspense>
        )}
      </div>
    </div>
  );
}

export default PostComposer;
