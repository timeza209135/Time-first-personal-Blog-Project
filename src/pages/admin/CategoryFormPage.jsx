import { useId, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AdminPage from "@/components/admin/AdminPage";
import { showAdminSuccess } from "@/components/admin/adminToast";
import { Input } from "@/components/ui/input";
import { useArticles } from "@/hooks/useArticles";
import { CATEGORY_MANAGEMENT_PATH, fieldClass, labelClass, primaryButtonClass } from "@/lib/admin";

function CategoryForm({ category }) {
  const { saveCategory } = useArticles();
  const navigate = useNavigate();
  const formId = useId();
  const [name, setName] = useState(category?.name ?? "");
  const [error, setError] = useState(null);
  const title = category ? "Edit category" : "Create category";

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = saveCategory(category?.id, name);

    if (message) {
      setError(message);
      return;
    }

    showAdminSuccess(
      title,
      category ? "Category has been successfully updated." : "Category has been successfully created.",
    );
    navigate(CATEGORY_MANAGEMENT_PATH);
  };

  return (
    <AdminPage
      title={title}
      actions={
        <button type="submit" form={formId} className={primaryButtonClass}>
          Save
        </button>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="w-full max-w-[480px]">
        <label htmlFor="category-name" className={labelClass}>Category name</label>
        <Input
          id="category-name"
          name="category-name"
          placeholder="Category name"
          value={name}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "category-name-error" : undefined}
          onChange={(event) => {
            setName(event.target.value);
            setError(null);
          }}
          className={fieldClass}
        />
        {error && <p id="category-name-error" role="alert" className="mt-2 text-sm text-[#D92D20]">{error}</p>}
      </form>
    </AdminPage>
  );
}

function CategoryFormPage() {
  const { categoryId } = useParams();
  const { categories, isLoading } = useArticles();

  if (isLoading) {
    return (
      <AdminPage title={categoryId ? "Edit category" : "Create category"}>
        <p role="status" className="text-[#75716B]">Loading...</p>
      </AdminPage>
    );
  }

  const category = categories.find(({ id }) => id === categoryId);
  if (categoryId && !category) {
    return (
      <AdminPage title="Edit category">
        <p className="text-[#75716B]">Category not found.</p>
        <Link to={CATEGORY_MANAGEMENT_PATH} className="mt-4 inline-block underline">
          Back to Category management
        </Link>
      </AdminPage>
    );
  }

  return <CategoryForm key={categoryId ?? "create"} category={category} />;
}

export default CategoryFormPage;
