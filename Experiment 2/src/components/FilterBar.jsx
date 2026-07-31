import { useSelector, useDispatch } from "react-redux";
import { setPlatformFilter, setSearch, setSortBy } from "../features/filters/filtersSlice";
import { platformMeta } from "./validationStrategy";

function FilterBar() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);

  return (
    <div className="filter-bar">
      <select value={filters.platform} onChange={(e) => dispatch(setPlatformFilter(e.target.value))}>
        <option value="all">All platforms</option>
        {Object.keys(platformMeta).map((key) => (
          <option key={key} value={key}>{platformMeta[key].label}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Search drafts…"
        value={filters.search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      <select value={filters.sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
    </div>
  );
}

export default FilterBar;
