import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import AdminPage from "@/components/admin/AdminPage";
import AdminSelect from "@/components/admin/AdminSelect";
import DeleteArticleDialog from "@/components/admin/DeleteArticleDialog";
import { showAdminSuccess, showArticleStorageError } from "@/components/admin/adminToast";
import { Input } from "@/components/ui/input";
import { useArticles } from "@/hooks/useArticles";
import {
  ARTICLE_MANAGEMENT_PATH,
  primaryButtonClass,
  sortCategories,
} from "@/lib/admin";

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
];

const headClass =
  "px-4 py-3 text-[16px] leading-[24px] font-normal text-[#75716B]";
const cellClass =
  "px-4 py-4 text-[16px] leading-[24px] text-[#26231E]";

function ArticleStatus({ status }) {
  const isPublished = status === "published";

  return (
    <span
      className={`inline-flex items-center gap-2 font-medium ${
        isPublished ? "text-[#067647]" : "text-[#75716B]"
      }`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {isPublished ? "Published" : "Draft"}
    </span>
  );
}

function ArticleManagementPage() {
  const { articles, categories, isLoading, deleteArticle } = useArticles();
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [articleToDelete, setArticleToDelete] = useState(null);
  const category = categories.find((item) => item.id === categoryId)?.name;
  const categoryOptions = [
    { value: "all", label: "All categories" },
    ...sortCategories(categories).map(({ id, name }) => ({ value: id, label: name })),
  ];

  // ค้นหาจากชื่อบทความ และกรองตามสถานะกับหมวดหมู่
  const searchText = keyword.trim().toLowerCase();
  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchText) &&
      (!status || article.status === status) &&
      (!category || article.category === category),
  );

  const handleDelete = () => {
    setArticleToDelete(null);
    if (!deleteArticle(articleToDelete.id)) {
      showArticleStorageError();
      return;
    }
    showAdminSuccess("Delete article", "Your article has been successfully deleted");
  };

  return (
    <AdminPage
      title="Article management"
      actions={
        <Link to={`${ARTICLE_MANAGEMENT_PATH}/create`} className={primaryButtonClass}>
          <Plus className="size-5" strokeWidth={1.75} />
          Create article
        </Link>
      }
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[360px]">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-[#75716B]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Search..."
            aria-label="Search articles"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            className="h-12 w-full rounded-lg border-[#DAD6D1] bg-white pr-4 pl-11 text-[16px] leading-[24px] text-[#26231E] shadow-none placeholder:text-[#75716B] focus-visible:border-[#75716B] focus-visible:ring-0 md:text-[16px]"
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <AdminSelect
            label="Status"
            placeholder="Status"
            value={status}
            onChange={(value) => setStatus(value === "all" ? "" : value)}
            options={statusOptions}
            className="w-full sm:w-[200px]"
          />
          <AdminSelect
            label="Category"
            placeholder="Category"
            value={categoryId}
            onChange={(value) => setCategoryId(value === "all" ? "" : value)}
            options={categoryOptions}
            className="w-full sm:w-[200px]"
          />
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-[#DAD6D1]">
        <table aria-label="Article list" className="w-full table-fixed text-left">
          <thead>
            <tr className="border-b border-[#DAD6D1]">
              <th scope="col" className={`${headClass} md:pl-6`}>Article title</th>
              <th scope="col" className={`${headClass} hidden w-[130px] md:table-cell`}>Category</th>
              <th scope="col" className={`${headClass} hidden w-[150px] md:table-cell`}>Status</th>
              <th scope="col" className={`${headClass} w-[92px] md:w-[110px]`}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredArticles.map((article) => (
                <tr key={article.id} className="even:bg-[#EFEEEC]">
                  <td className={`${cellClass} md:pl-6`}>
                    <span className="block wrap-anywhere md:truncate" title={article.title}>
                      {article.title}
                    </span>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] leading-5 text-[#75716B] md:hidden">
                      {article.category && <span>{article.category}</span>}
                      <ArticleStatus status={article.status} />
                    </div>
                  </td>
                  <td className={`${cellClass} hidden md:table-cell`}>{article.category || "-"}</td>
                  <td className={`${cellClass} hidden md:table-cell`}>
                    <ArticleStatus status={article.status} />
                  </td>
                  <td className="px-2 py-3 md:px-4">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={`${ARTICLE_MANAGEMENT_PATH}/${article.id}`}
                        aria-label={`Edit ${article.title}`}
                        className="grid size-9 place-items-center rounded text-[#43403B] hover:bg-[#DAD6D1]"
                      >
                        <Pencil className="size-4" strokeWidth={1.75} />
                      </Link>
                      <button
                        type="button"
                        aria-label={`Delete ${article.title}`}
                        onClick={() => setArticleToDelete(article)}
                        className="grid size-9 cursor-pointer place-items-center rounded text-[#75716B] hover:bg-[#DAD6D1] hover:text-[#D92D20]"
                      >
                        <Trash2 className="size-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </td>
                </tr>
            ))}

            {filteredArticles.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-5 text-center text-[16px] leading-[24px] text-[#75716B]"
                >
                  {isLoading ? "Loading..." : "No articles found."}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <DeleteArticleDialog
        open={Boolean(articleToDelete)}
        onClose={() => setArticleToDelete(null)}
        onConfirm={handleDelete}
      />
    </AdminPage>
  );
}

export default ArticleManagementPage;
