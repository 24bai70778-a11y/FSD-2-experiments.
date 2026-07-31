import { useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectFilteredDrafts, selectDraftsStatus } from "../features/drafts/draftsSelectors";
import { fetchDrafts, deleteDraft } from "../features/drafts/draftsSlice";
import DraftCard from "./DraftCard";

function DraftList() {
  const dispatch = useDispatch();
  const drafts = useSelector(selectFilteredDrafts);
  const status = useSelector(selectDraftsStatus);

  useEffect(() => {
    if (status === "idle") dispatch(fetchDrafts());
  }, [status, dispatch]);

  // useCallback keeps this function reference stable across renders,
  // so it doesn't defeat DraftCard's memoization
  const handleDelete = useCallback((id) => dispatch(deleteDraft(id)), [dispatch]);

  if (status === "loading") return <p className="empty-text">Loading drafts…</p>;
  if (drafts.length === 0) return <p className="empty-text">No drafts match your filters.</p>;

  return (
    <div className="draft-grid">
      {drafts.map((draft) => (
        <DraftCard key={draft.id} draft={draft} onDelete={handleDelete} />
      ))}
    </div>
  );
}

export default DraftList;
