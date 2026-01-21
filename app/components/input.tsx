interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  containerStyle?: string;
  label?: string;
}

export const Input = ({ label, containerStyle, ...inputProps }: InputProps) => {
    return (
      <div className={containerStyle ? containerStyle : "flex flex-col gap-1"}>
        {label && (
          <label htmlFor="" className="text-(length:--size-body)">
            {label}
          </label>
        )}
        <div className="p-[1px] rounded-lg bg-gray-200 focus-within:bg-linear-to-r focus-within:from-linear-gradient-from focus-within:to-linear-gradient-to">
          <input
            type="text"
            placeholder="e.g Jane Appleseed"
            className="w-full px-3 py-2 bg-white rounded-lg placeholder:text-gray-200 outline-none"
            {...inputProps}
          />
        </div>
      </div>
    );
}