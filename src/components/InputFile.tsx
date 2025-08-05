import { ChangeEvent, FocusEvent, useRef } from "react";
import InputText from "./Input";
import Button from "./Button";
import UploadIcon from "public/icons/upload.svg";

interface InputFileProps {
  name: string;
  value: string;
  error?: boolean;
  helperText?: string;
  label?: string;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  variant?: "primary" | "secondary";
}

const InputFile: React.FC<InputFileProps> = ({
  name,
  value,
  error,
  helperText,
  label,
  onBlur,
  onChange,
  variant = "primary",
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex items-end w-full gap-1">
      <InputText
        name={name}
        className="grow"
        label={label}
        value={value}
        error={error}
        readOnly
      />

      <input
        ref={inputRef}
        id={name}
        type="file"
        className="hidden"
        onBlur={onBlur}
        name={name}
        onChange={onChange}
      />

      <Button
        variant="outlined"
        className="p-3.5 cursor-pointer"
        onClick={handleClick}
        type="button"
      >
        <UploadIcon />
      </Button>
    </div>
  );
};

export default InputFile;
