import { useCallback, useEffect, useState } from "react";
import { feedApi } from "../api";
import { FeedPost } from "../types";

export function useFeed() {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (pageNum: number) => {
    try {
      const data = await feedApi.get(pageNum);
      setPosts((prev) =>
        pageNum === 1 ? data.posts : [...prev, ...data.posts],
      );
      setHasMore(data.hasMore);
      setPage(pageNum);
    } catch (err) {
      console.log("Feed error:", err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load(1);
  }, [load]);

  const refresh = useCallback(() => {
    setRefreshing(true);
    load(1);
  }, [load]);

  /** Silent refetch of page 1 - for revalidating on focus without the pull-to-refresh spinner. */
  const reload = useCallback(() => {
    load(1);
  }, [load]);

  const loadMore = useCallback(() => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    load(page + 1);
  }, [hasMore, loadingMore, page, load]);

  return { posts, loading, loadingMore, refreshing, refresh, reload, loadMore };
}
