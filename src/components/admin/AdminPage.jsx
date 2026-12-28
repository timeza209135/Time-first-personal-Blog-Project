// ส่วนหัวและพื้นที่เนื้อหาของแต่ละหน้า admin
function AdminPage({ title, actions, children }) {
  return (
    <>
      <header className="flex min-h-24 flex-wrap items-center justify-between gap-4 border-b border-[#DAD6D1] px-6 py-4 lg:px-[60px]">
        <h1 className="text-[24px] leading-[32px] font-semibold text-[#26231E]">
          {title}
        </h1>
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      </header>
      <div className="px-6 py-10 lg:px-[60px]">{children}</div>
    </>
  );
}

export default AdminPage;
