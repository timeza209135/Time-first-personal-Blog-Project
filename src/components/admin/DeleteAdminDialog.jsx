import AdminConfirmDialog from "@/components/admin/AdminConfirmDialog";

function DeleteAdminDialog(props) {
  return <AdminConfirmDialog {...props} confirmLabel="Delete" />;
}

export default DeleteAdminDialog;
