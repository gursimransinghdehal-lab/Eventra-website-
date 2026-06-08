import React from "react";

export default function FormInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  className = "",
  readOnly,
  disabled,
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm text-zinc-400 leading-none mb-1">
        {label}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        disabled={disabled}
        className={`w-full px-4 py-2 bg-[#020617] border border-zinc-800 
        rounded-xl focus:outline-none focus:ring-2 focus:ring-white focus:border-white
        ${className}`}
      />
    </div>
  );
}
       