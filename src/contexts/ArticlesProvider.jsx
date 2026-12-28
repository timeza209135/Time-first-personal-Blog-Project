import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { ArticlesContext } from "@/contexts/articles-context";
import { blogPosts } from "@/data/blogPosts";

const POSTS_API_URL = "https://blog-post-project-api.vercel.app/posts";
const STORAGE_KEY = "blog-admin-articles-v1";

function loadSavedArticles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : null;
  } catch {
    return null;
  }
}

// เริ่มจากบทความใน API และบันทึกการเปลี่ยนแปลงไว้ในเบราว์เซอร์
export function ArticlesProvider({ children }) {
  const [articles, setArticles] = useState(loadSavedArticles);
  const isLoading = articles === null;

  useEffect(() => {
    if (!isLoading) return;

    const controller = new AbortController();

    const fetchArticles = async () => {
      let posts = blogPosts;

      try {
        const response = await axios.get(POSTS_API_URL, {
          params: { page: 1, limit: 100 },
          signal: controller.signal,
          timeout: 8000,
        });
        if (Array.isArray(response.data.posts)) {
          posts = response.data.posts;
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Failed to fetch articles:", error);
        }
      }

      if (!controller.signal.aborted) {
        setArticles(posts.map((post) => ({ ...post, status: "published" })));
      }
    };

    fetchArticles();
    return () => controller.abort();
  }, [isLoading]);

  const saveArticles = useCallback((nextArticles) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextArticles));
    } catch {
      return false;
    }

    setArticles(nextArticles);
    return true;
  }, []);

  // เพิ่มบทความใหม่ไว้บนสุดของรายการ
  const createArticle = useCallback(
    (article) =>
      saveArticles([
        { ...article, id: `local-${crypto.randomUUID()}`, date: new Date().toISOString(), likes: 0 },
        ...articles,
      ]),
    [articles, saveArticles],
  );

  const updateArticle = useCallback(
    (id, changes) =>
      saveArticles(articles.map((item) => (item.id === id ? { ...item, ...changes } : item))),
    [articles, saveArticles],
  );

  const deleteArticle = useCallback(
    (id) => saveArticles(articles.filter((item) => item.id !== id)),
    [articles, saveArticles],
  );

  const value = useMemo(
    () => ({ articles: articles ?? [], isLoading, createArticle, updateArticle, deleteArticle }),
    [articles, isLoading, createArticle, updateArticle, deleteArticle],
  );

  return (
    <ArticlesContext.Provider value={value}>{children}</ArticlesContext.Provider>
  );
}
