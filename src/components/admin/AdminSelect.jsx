import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ดรอปดาวน์สำหรับหน้า admin
function AdminSelect({ id, label, value, onChange, options, placeholder, className = "" }) {
  return (
    <Select value={value || null} onValueChange={onChange} items={options}>
      <SelectTrigger
        id={id}
        aria-label={label}
        className={`h-12! rounded-lg border-[#DAD6D1] bg-white px-4 text-[16px] text-[#26231E] shadow-none focus-visible:border-[#75716B] focus-visible:ring-0 data-placeholder:text-[#75716B] ${className}`}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="py-2 pl-3 font-admin text-[16px] text-[#26231E]"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default AdminSelect;
