import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Image, Trash2 } from "lucide-react";
import AdminPage from "@/components/admin/AdminPage";
import AdminSelect from "@/components/admin/AdminSelect";
import DeleteArticleDialog from "@/components/admin/DeleteArticleDialog";
import {
  showAdminError,
  showAdminSuccess,
  showArticleStorageError,
} from "@/components/admin/adminToast";
import { Input } from "@/components/ui/input";
import { useArticles } from "@/hooks/useArticles";
import {
  ARTICLE_MANAGEMENT_PATH,
  fieldClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
  sortCategories,
  textareaClass,
} from "@/lib/admin";

const AUTHOR_NAME = "Thompson P.";
const INTRODUCTION_LIMIT = 120;
const MAX_THUMBNAIL_BYTES = 2 * 1024 * 1024;
// ฟอร์มเดียวกันสำหรับสร้างและแก้ไขบทความ
function ArticleForm({ article }) {
  const navigate = useNavigate();
  const { categories, createArticle, updateArticle, deleteArticle } = useArticles();
  const categoryOptions = sortCategories(categories).map(({ name }) => ({ value: name, label: name }));
  const fileInputRef = useRef(null);
  const isEdit = Boolean(article);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isReadingImage, setIsReadingImage] = useState(false);
  const [form, setForm] = useState({
    image: article?.image ?? "",
    category: article?.category ?? "",
    title: article?.title ?? "",
    description: article?.description ?? "",
    content: article?.content ?? "",
  });

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  // เลือกไฟล์รูป แล้วแสดงตัวอย่าง thumbnail
  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      showAdminError("Invalid file", "Please upload an image file");
      return;
    }

    if (file.size > MAX_THUMBNAIL_BYTES) {
      showAdminError("Image is too large", "Please upload an image up to 2 MB");
      return;
    }

    setIsReadingImage(true);
    const reader = new FileReader();
    reader.onload = () => updateField("image", String(reader.result || ""));
    reader.onerror = () => showAdminError("Could not read the image", "Please try another image");
    reader.onloadend = () => setIsReadingImage(false);
    reader.readAsDataURL(file);
  };

  const handleSave = (status) => {
    const data = {
      image: form.image,
      category: form.category,
      title: form.title.trim(),
      description: form.description.trim(),
      content: form.content.trim(),
      author: article?.author ?? AUTHOR_NAME,
      status,
    };

    // draft ต้องมีชื่อบทความ ส่วน publish ต้องกรอกครบทุกช่อง
    if (!data.title) {
      showAdminError("Missing title", "Please enter an article title");
      return;
    }

    if (
      data.description.length > INTRODUCTION_LIMIT &&
      data.description !== article?.description?.trim()
    ) {
      showAdminError("Introduction is too long", "Please use up to 120 characters");
      return;
    }

    if (
      status === "published" &&
      (!data.image || !data.category || !data.description || !data.content)
    ) {
      showAdminError(
        "Missing information",
        "Please fill in the thumbnail, category, introduction and content before publishing",
      );
      return;
    }

    if (!(isEdit ? updateArticle(article.id, data) : createArticle(data))) {
      showArticleStorageError();
      return;
    }

    if (isEdit) {
      showAdminSuccess(
        "Edit article and saved",
        status === "draft"
          ? "Your article has been saved as draft"
          : "Your article has been successfully updated",
      );
    } else {
      if (status === "draft") {
        showAdminSuccess("Create article and saved as draft", "You can publish article later");
      } else {
        showAdminSuccess(
          "Create article and published",
          "Your article has been successfully published",
        );
      }
    }

    navigate(ARTICLE_MANAGEMENT_PATH);
  };

  const handleDelete = () => {
    setIsDeleteOpen(false);
    if (!deleteArticle(article.id)) {
      showArticleStorageError();
      return;
    }
    showAdminSuccess("Delete article", "Your article has been successfully deleted");
    navigate(ARTICLE_MANAGEMENT_PATH);
  };

  return (
    <AdminPage
      title={isEdit ? "Edit article" : "Create article"}
      actions={
        <>
          <button
            type="button"
            disabled={isReadingImage}
            onClick={() => handleSave("draft")}
            className={secondaryButtonClass}
          >
            Save as draft
          </button>
          <button
            type="button"
            disabled={isReadingImage}
            onClick={() => handleSave("published")}
            className={primaryButtonClass}
          >
            {article?.status === "published" ? "Save" : "Save and publish"}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-7">
        <div>
          <span className={labelClass}>Thumbnail image</span>
          <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:gap-7">
            <div className="flex aspect-video w-full max-w-[480px] items-center justify-center overflow-hidden rounded-lg bg-[#EFEEEC]">
              {form.image ? (
                <img
                  src={form.image}
                  alt="Article thumbnail"
                  className="size-full object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center rounded-lg border border-dashed border-[#DAD6D1]">
                  <Image className="size-8 text-[#75716B]" strokeWidth={1.5} />
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
            />
            <button
              type="button"
              disabled={isReadingImage}
              onClick={() => fileInputRef.current?.click()}
              className={secondaryButtonClass}
            >
              {isReadingImage ? "Reading image..." : "Upload thumbnail image"}
            </button>
          </div>
        </div>

        <div className="w-full max-w-[480px]">
          <label htmlFor="article-category" className={labelClass}>
            Category
          </label>
          <AdminSelect
            id="article-category"
            placeholder="Select category"
            value={form.category}
            onChange={(value) => updateField("category", value)}
            options={categoryOptions}
            className="mt-1 w-full"
          />
        </div>

        <div className="w-full max-w-[480px]">
          <label htmlFor="article-author" className={labelClass.replace("text-[#75716B]", "text-[#B3B0AB]")}>
            Author name
          </label>
          <Input
            id="article-author"
            value={article?.author ?? AUTHOR_NAME}
            disabled
            className={`${fieldClass} border-[#EFEEEC] bg-[#EFEEEC] text-[#B3B0AB] disabled:bg-[#EFEEEC] disabled:opacity-100`}
          />
        </div>

        <div>
          <label htmlFor="article-title" className={labelClass}>
            Title
          </label>
          <Input
            id="article-title"
            placeholder="Article title"
            value={form.title}
            onChange={(event) => updateField("title", event.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="article-introduction" className={labelClass}>
            Introduction (max 120 letters)
          </label>
          <textarea
            id="article-introduction"
            placeholder="Introduction"
            maxLength={INTRODUCTION_LIMIT}
            value={form.description}
            onChange={(event) => updateField("description", event.target.value)}
            className={`${textareaClass} h-[140px]`}
          />
        </div>

        <div>
          <label htmlFor="article-content" className={labelClass}>
            Content
          </label>
          <textarea
            id="article-content"
            placeholder="Content"
            value={form.content}
            onChange={(event) => updateField("content", event.target.value)}
            className={`${textareaClass} h-[560px]`}
          />
        </div>

        {isEdit ? (
          <button
            type="button"
            onClick={() => setIsDeleteOpen(true)}
            className="inline-flex w-fit cursor-pointer items-center gap-2 text-[16px] leading-[24px] font-medium text-[#26231E] hover:opacity-70"
          >
            <Trash2 className="size-5" strokeWidth={1.75} />
            <span className="underline underline-offset-2">Delete article</span>
          </button>
        ) : null}
      </div>

      <DeleteArticleDialog
        open={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </AdminPage>
  );
}

function ArticleFormPage() {
  const { articleId } = useParams();
  const { articles, isLoading } = useArticles();

  if (isLoading) {
    return (
      <AdminPage title={articleId ? "Edit article" : "Create article"}>
        <p role="status" className="text-[16px] text-[#75716B]">Loading...</p>
      </AdminPage>
    );
  }

  if (!articleId) {
    return <ArticleForm key="create" />;
  }

  const article = articles.find((item) => String(item.id) === articleId);

  if (!article) {
    return (
      <AdminPage title="Edit article">
        <p className="text-[16px] text-[#75716B]">Article not found.</p>
        <Link
          to={ARTICLE_MANAGEMENT_PATH}
          className="mt-4 inline-block text-[16px] font-medium text-[#26231E] underline"
        >
          Back to Article management
        </Link>
      </AdminPage>
    );
  }

  return <ArticleForm key={article.id} article={article} />;
}

export default ArticleFormPage;
