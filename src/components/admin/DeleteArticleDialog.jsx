import DeleteAdminDialog from "@/components/admin/DeleteAdminDialog";

function DeleteArticleDialog({ open, onClose, onConfirm }) {
  return (
    <DeleteAdminDialog
      open={open}
      title="Delete article"
      description="Do you want to delete this article?"
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}

export default DeleteArticleDialog;
