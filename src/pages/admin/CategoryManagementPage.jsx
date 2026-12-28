import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import AdminPage from "@/components/admin/AdminPage";
import DeleteAdminDialog from "@/components/admin/DeleteAdminDialog";
import { showAdminError, showAdminSuccess } from "@/components/admin/adminToast";
import { Input } from "@/components/ui/input";
import { useArticles } from "@/hooks/useArticles";
import { CATEGORY_MANAGEMENT_PATH, fieldClass, primaryButtonClass, sortCategories } from "@/lib/admin";

function CategoryManagementPage() {
  const { articles, categories, deleteCategory, isLoading } = useArticles();
  const [query, setQuery] = useState("");
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const searchText = query.trim().toLowerCase();
  const visibleCategories = sortCategories(categories).filter(({ name }) =>
    name.toLowerCase().includes(searchText),
  );
  const hasArticles = categoryToDelete &&
    articles.some(({ category }) => category === categoryToDelete.name);

  const handleDelete = () => {
    if (!deleteCategory(categoryToDelete.id)) {
      setCategoryToDelete(null);
      showAdminError("Could not delete category", "Could not save to browser storage. Try again.");
      return;
    }

    setCategoryToDelete(null);
    showAdminSuccess("Delete category", "Category has been successfully deleted.");
  };

  return (
    <AdminPage
      title="Category management"
      actions={
        <Link to={`${CATEGORY_MANAGEMENT_PATH}/create`} className={primaryButtonClass}>
          <Plus className="size-5" aria-hidden="true" />
          Create category
        </Link>
      }
    >
      <div className="relative w-full max-w-[360px]">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-[#75716B]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <Input
          type="search"
          aria-label="Search categories"
          placeholder="Search..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className={`${fieldClass} mt-0 pl-11`}
        />
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-[#DAD6D1]">
        <table aria-label="Category list" className="w-full table-fixed text-left">
          <thead>
            <tr className="border-b border-[#DAD6D1]">
              <th scope="col" className="px-4 py-3 font-normal text-[#75716B] sm:px-6">Category</th>
              <th scope="col" className="w-24 sm:w-28">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleCategories.map(({ id, name }) => (
              <tr key={id} className="even:bg-[#EFEEEC]">
                <td className="px-4 py-4 wrap-anywhere text-[#26231E] sm:px-6">{name}</td>
                <td className="px-2 py-3 sm:px-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      to={`${CATEGORY_MANAGEMENT_PATH}/${id}`}
                      aria-label={`Edit ${name}`}
                      className="grid size-9 place-items-center rounded text-[#43403B] hover:bg-[#DAD6D1]"
                    >
                      <Pencil className="size-4" strokeWidth={1.75} />
                    </Link>
                    <button
                      type="button"
                      aria-label={`Delete ${name}`}
                      onClick={() => setCategoryToDelete({ id, name })}
                      className="grid size-9 cursor-pointer place-items-center rounded text-[#75716B] hover:bg-[#DAD6D1] hover:text-[#D92D20]"
                    >
                      <Trash2 className="size-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {visibleCategories.length === 0 && (
              <tr>
                <td colSpan={2} className="px-4 py-5 text-center text-[#75716B]">
                  {isLoading ? "Loading..." : "No categories found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <DeleteAdminDialog
        open={Boolean(categoryToDelete)}
        title="Delete category"
        description={hasArticles
          ? "Do you want to delete this category? Its articles will stay but no longer have a category."
          : "Do you want to delete this category?"}
        onClose={() => setCategoryToDelete(null)}
        onConfirm={handleDelete}
      />
    </AdminPage>
  );
}

export default CategoryManagementPage;
