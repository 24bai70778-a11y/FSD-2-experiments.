import { memo } from "react";
import { platformMeta } from "./validationStrategy";

function DraftCard({ draft, onDelete }) {
  const meta = platformMeta[draft.platform] || {};

  return (
    <div className="draft-card" style={{ borderColor: meta.color || "#555" }}>
      <div className="draft-tag" style={{ background: meta.gradient }}>
        {meta.label || draft.platform}
      </div>
      <p className="draft-content">{draft.content || "(no text)"}</p>
      {draft.attachments > 0 && (
        <span className="draft-attach-count">📎 {draft.attachments} file(s)</span>
      )}
      <span className="draft-date">
        {draft.createdAt ? new Date(draft.createdAt).toLocaleString() : ""}
      </span>
      <button className="delete-btn" onClick={() => onDelete(draft.id)}>
        Delete
      </button>
    </div>
  );
}

// Skips re-rendering this card unless the props it actually uses change —
// important once the drafts list gets long.
export default memo(DraftCard);
