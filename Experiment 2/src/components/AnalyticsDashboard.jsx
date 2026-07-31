import { memo } from "react";
import { useSelector } from "react-redux";
import { selectAnalytics } from "../features/drafts/draftsSelectors";
import { platformMeta } from "./validationStrategy";

function AnalyticsDashboard() {
  const { total, byPlatform, avgLength, totalAttachments } = useSelector(selectAnalytics);

  return (
    <div className="analytics-panel">
      <h3>Analytics</h3>
      <div className="stat-row">
        <div className="stat-box"><span>{total}</span><label>Total drafts</label></div>
        <div className="stat-box"><span>{avgLength}</span><label>Avg. characters</label></div>
        <div className="stat-box"><span>{totalAttachments}</span><label>Attachments</label></div>
      </div>
      <div className="platform-bars">
        {Object.keys(platformMeta).map((key) => {
          const count = byPlatform[key] || 0;
          const pct = total ? Math.round((count / total) * 100) : 0;
          return (
            <div className="bar-row" key={key}>
              <span className="bar-label">{platformMeta[key].label}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${pct}%`, background: platformMeta[key].gradient }}
                />
              </div>
              <span className="bar-count">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(AnalyticsDashboard);
