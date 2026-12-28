import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { ArticlesContext } from "@/contexts/articles-context";
import { blogPosts } from "@/data/blogPosts";

const POSTS_API_URL = "https://blog-post-project-api.vercel.app/posts";
const STORAGE_KEY = "blog-admin-articles-v1";
const DEFAULT_CATEGORIES = ["Cat", "General", "Inspiration"];

function withInitialCategories(articles) {
  const names = new Set(DEFAULT_CATEGORIES);
  for (const article of articles) {
    if (article.category) names.add(article.category);
  }
  const categories = [...names].map((name, index) => ({ id: `initial-${index}`, name }));
  return { articles, categories };
}

function loadSavedData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    // Older versions saved the article array on its own.
    if (Array.isArray(saved)) return withInitialCategories(saved);
    if (Array.isArray(saved?.articles) && Array.isArray(saved.categories)) return saved;
    return null;
  } catch {
    return null;
  }
}

// เริ่มจากบทความใน API และบันทึกการเปลี่ยนแปลงไว้ในเบราว์เซอร์
export function ArticlesProvider({ children }) {
  const [data, setData] = useState(loadSavedData);
  const isLoading = data === null;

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
        setData(withInitialCategories(posts.map((post) => ({ ...post, status: "published" }))));
      }
    };

    fetchArticles();
    return () => controller.abort();
  }, [isLoading]);

  // Save both collections together so article assignments stay in sync.
  const saveData = useCallback((nextData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
    } catch {
      return false;
    }

    setData(nextData);
    return true;
  }, []);

  // เพิ่มบทความใหม่ไว้บนสุดของรายการ
  const createArticle = useCallback(
    (article) =>
      saveData({
        ...data,
        articles: [
          { ...article, id: `local-${crypto.randomUUID()}`, date: new Date().toISOString(), likes: 0 },
          ...data.articles,
        ],
      }),
    [data, saveData],
  );

  const updateArticle = useCallback(
    (id, changes) =>
      saveData({
        ...data,
        articles: data.articles.map((item) => (item.id === id ? { ...item, ...changes } : item)),
      }),
    [data, saveData],
  );

  const deleteArticle = useCallback(
    (id) => saveData({ ...data, articles: data.articles.filter((item) => item.id !== id) }),
    [data, saveData],
  );

  const saveCategory = useCallback((id, rawName) => {
    const name = rawName.trim();
    if (!name) return "Enter a category name.";
    if (data.categories.some((item) =>
      item.id !== id && item.name.toLowerCase() === name.toLowerCase(),
    )) {
      return "A category with this name already exists.";
    }

    const previous = data.categories.find((item) => item.id === id);
    const categories = previous
      ? data.categories.map((item) => (item.id === id ? { ...item, name } : item))
      : [...data.categories, { id: crypto.randomUUID(), name }];
    const articles = previous && previous.name !== name
      ? data.articles.map((item) => item.category === previous.name ? { ...item, category: name } : item)
      : data.articles;

    return saveData({ articles, categories }) ? null : "Could not save to browser storage. Try again.";
  }, [data, saveData]);

  const deleteCategory = useCallback((id) => {
    const category = data.categories.find((item) => item.id === id);
    if (!category) return false;

    return saveData({
      categories: data.categories.filter((item) => item.id !== id),
      articles: data.articles.map((item) =>
        item.category === category.name ? { ...item, category: "" } : item,
      ),
    });
  }, [data, saveData]);

  const value = useMemo(
    () => ({
      articles: data?.articles ?? [],
      categories: data?.categories ?? [],
      isLoading,
      createArticle,
      updateArticle,
      deleteArticle,
      saveCategory,
      deleteCategory,
    }),
    [data, isLoading, createArticle, updateArticle, deleteArticle, saveCategory, deleteCategory],
  );

  return (
    <ArticlesContext.Provider value={value}>{children}</ArticlesContext.Provider>
  );
}
