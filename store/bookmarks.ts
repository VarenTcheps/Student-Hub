import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface BookmarksState {
  bookmarks: string[];
  addBookmark: (jobId: string) => Promise<void>;
  removeBookmark: (jobId: string) => Promise<void>;
  isBookmarked: (jobId: string) => boolean;
  loadBookmarks: () => Promise<void>;
}

export const useBookmarkStore = create<BookmarksState>((set, get) => ({
  bookmarks: [],
  addBookmark: async (jobId: string) => {
    const bookmarks = [...get().bookmarks, jobId];
    set({ bookmarks });
    await AsyncStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  },
  removeBookmark: async (jobId: string) => {
    const bookmarks = get().bookmarks.filter(id => id !== jobId);
    set({ bookmarks });
    await AsyncStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  },
  isBookmarked: (jobId: string) => {
    return get().bookmarks.includes(jobId);
  },
  loadBookmarks: async () => {
    const stored = await AsyncStorage.getItem('bookmarks');
    if (stored) {
      set({ bookmarks: JSON.parse(stored) });
    }
  },
}));
