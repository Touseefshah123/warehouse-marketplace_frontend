import { useRef } from "react";
import TypographyComponent from "../TypographyComponent";
import { Paperclip, X } from "lucide-react";

const FileUploadInput = ({
    label,
    file,
    onFileChange,
    onRemove,
    error
}: {
    label: string,
    file: File | null,
    onFileChange: (file: File | null) => void,
    onRemove: () => void,
    error?: string
}) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        inputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileChange(e.target.files[0]);
        }
    };

    return (
        <div className="flex flex-col">
            <TypographyComponent className="text-[14px] font-medium text-[#006747] ml-0.5 mb-2">
                {label}
            </TypographyComponent>
            <div
                onClick={handleClick}
                className="flex items-center justify-between h-9 px-3 bg-[#F4F7F6] border border-[#DDDDDD] rounded-md cursor-pointer hover:border-[#006747] transition-colors"
            >
                <div className="flex items-center gap-2 overflow-hidden">
                    <Paperclip size={16} className="text-[#006747] shrink-0" />
                    <span className={`text-[14px] truncate ${file ? "text-[#1A2B23]" : "text-[#1A2B23]/50"}`}>
                        {file ? file.name : "Select a file"}
                    </span>
                </div>
                {file && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onRemove();
                        }}
                        className="text-[#006747] hover:text-red-500"
                    >
                        <X size={16} />
                    </button>
                )}
                <input
                    type="file"
                    ref={inputRef}
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png"
                />
            </div>
            {error && <p className="text-red-500 text-[11px] sm:text-xs ml-2 mt-1">{error}</p>}
        </div>
    );
};

export default FileUploadInput;
