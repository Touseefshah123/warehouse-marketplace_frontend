import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { FC } from "react";

type Option = {
    value: string;
    label: string;
}

type IProps = {
    placeholder: string;
    className?: string;
    options: Option[];
    value?: string;
    onValueChange?: (value: string) => void;
    label?: string;
    disabled?: boolean;
}

const SelectComponent: FC<IProps> = ({ placeholder, className, options, value, onValueChange, label, disabled }) => {
    return (
        <div className="w-full flex flex-col">
            {label && (
                <label className="text-[14px] font-medium text-primary ml-0.5 mb-2">
                    {label}
                </label>
            )}
            <Select value={value} onValueChange={onValueChange} disabled={disabled}>
                <SelectTrigger className={`w-full ${className}`}>
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {options.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>

    )
}

export default SelectComponent