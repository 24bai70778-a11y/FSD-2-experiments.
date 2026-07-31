import { memo } from "react";
import { useSelector } from "react-redux";
import { selectCalendarView } from "../features/drafts/draftsSelectors";
import { platformMeta } from "./validationStrategy";

function CalendarView() {
  const groups = useSelector(selectCalendarView);

  if (groups.length === 0) {
    return <p className="empty-text">No drafts to show on the calendar yet.</p>;
  }

  return (
    <div className="calendar-panel">
      <h3>Drafts by date</h3>
      {groups.map(({ date, items }) => (
        <div className="calendar-day" key={date}>
          <div className="calendar-date">{date}</div>
          <div className="calendar-items">
            {items.map((d) => (
              <span
                key={d.id}
                className="calendar-chip"
                style={{ background: platformMeta[d.platform]?.gradient }}
                title={d.content}
              >
                {platformMeta[d.platform]?.label || d.platform}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default memo(CalendarView);
