import { createSelector } from "@reduxjs/toolkit";

// Base ("input") selectors — cheap, no computation
const selectDraftItems = (state) => state.drafts.items;
const selectFilters = (state) => state.filters;
export const selectDraftsStatus = (state) => state.drafts.status;

// Memoized: only recomputes when `drafts` or `filters` actually change,
// not on every store update (e.g. typing in the composer doesn't touch this slice)
export const selectFilteredDrafts = createSelector(
  [selectDraftItems, selectFilters],
  (drafts, filters) => {
    let result = drafts;

    if (filters.platform !== "all") {
      result = result.filter((d) => d.platform === filters.platform);
    }

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter((d) => d.content.toLowerCase().includes(q));
    }

    return [...result].sort((a, b) =>
      filters.sortBy === "newest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );
  }
);

// Memoized analytics — only recomputes when the drafts array changes
export const selectAnalytics = createSelector([selectDraftItems], (drafts) => {
  const total = drafts.length;
  const byPlatform = drafts.reduce((acc, d) => {
    acc[d.platform] = (acc[d.platform] || 0) + 1;
    return acc;
  }, {});
  const avgLength = total
    ? Math.round(drafts.reduce((sum, d) => sum + d.content.length, 0) / total)
    : 0;
  const totalAttachments = drafts.reduce((sum, d) => sum + (d.attachments || 0), 0);

  return { total, byPlatform, avgLength, totalAttachments };
});

// Memoized calendar grouping — only recomputes when the drafts array changes
export const selectCalendarView = createSelector([selectDraftItems], (drafts) => {
  const groups = {};
  drafts.forEach((d) => {
    const dateKey = d.createdAt ? d.createdAt.slice(0, 10) : "unknown";
    if (!groups[dateKey]) groups[dateKey] = [];
    groups[dateKey].push(d);
  });

  return Object.entries(groups)
    .sort((a, b) => new Date(b[0]) - new Date(a[0]))
    .map(([date, items]) => ({ date, items }));
});

// Selector factory — returns a fresh memoized selector per call site,
// so multiple components can each track a different platform without
// clobbering each other's memoization cache
export const makeSelectDraftsByPlatform = () =>
  createSelector(
    [selectDraftItems, (_, platform) => platform],
    (drafts, platform) => drafts.filter((d) => d.platform === platform)
  );
