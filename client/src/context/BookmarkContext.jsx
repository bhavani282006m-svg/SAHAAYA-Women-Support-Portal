import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "./authStore";
import { api } from "../services/api";
import { BookmarkContext } from "./bookmarkStore";

const EMPTY_BOOKMARK_IDS = new Set();

export function BookmarkProvider({ children }) {
  const { account, isUser } = useAuth();
  const accountId = isUser ? String(account?.id || "") : "";
  const [bookmarkState, setBookmarkState] = useState({ accountId: "", ids: new Set(), error: "" });
  const pendingIds = useRef(new Set());

  useEffect(() => {
    let active = true;
    pendingIds.current.clear();
    if (!isUser || !accountId) return () => { active = false; };
    api.getMyBookmarks()
      .then((bookmarks) => {
        if (active) {
          setBookmarkState({
            accountId,
            ids: new Set(bookmarks.map((bookmark) => bookmark.resource?._id).filter(Boolean).map(String)),
            error: ""
          });
        }
      })
      .catch((requestError) => {
        if (active) setBookmarkState({ accountId, ids: new Set(), error: requestError.message });
      });

    return () => {
      active = false;
    };
  }, [isUser, accountId]);

  const isCurrentAccount = Boolean(isUser && accountId && bookmarkState.accountId === accountId);
  const bookmarkIds = isCurrentAccount ? bookmarkState.ids : EMPTY_BOOKMARK_IDS;
  const loading = Boolean(isUser && accountId && !isCurrentAccount);
  const error = isCurrentAccount ? bookmarkState.error : "";
  const isBookmarked = useCallback((resourceId) => bookmarkIds.has(String(resourceId)), [bookmarkIds]);

  const toggleBookmark = useCallback(async (resourceId) => {
    const id = String(resourceId);
    if (!isUser || pendingIds.current.has(id)) return;

    pendingIds.current.add(id);
    try {
      if (bookmarkIds.has(id)) {
        await api.removeBookmark(id);
        setBookmarkState((current) => {
          const updated = new Set(current.accountId === accountId ? current.ids : []);
          updated.delete(id);
          return { accountId, ids: updated, error: current.accountId === accountId ? current.error : "" };
        });
      } else {
        await api.addBookmark(id);
        setBookmarkState((current) => ({
          accountId,
          ids: new Set(current.accountId === accountId ? current.ids : []).add(id),
          error: current.accountId === accountId ? current.error : ""
        }));
      }
    } finally {
      pendingIds.current.delete(id);
    }
  }, [accountId, bookmarkIds, isUser]);

  const value = useMemo(() => ({
    bookmarkIds,
    isBookmarked,
    toggleBookmark,
    loading,
    error
  }), [bookmarkIds, isBookmarked, toggleBookmark, loading, error]);

  return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>;
}

