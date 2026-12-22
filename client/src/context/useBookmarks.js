import { useContext } from "react";
import { BookmarkContext } from "./bookmarkStore";

export const useBookmarks = () => useContext(BookmarkContext);
