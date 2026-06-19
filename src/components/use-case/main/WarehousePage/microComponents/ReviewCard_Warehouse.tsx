import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react"; // Using Lucide for the icon

interface ReviewCardProps {
  text: string;
  author: string;
  role: string;
  avatarSrc?: string;
}

const ReviewCard_Warehouse: React.FC<ReviewCardProps> = ({
  text,
  author,
  role,
  avatarSrc,
}) => {
  return (
    <div className="bg-white border border-gray-100 rounded-[24px] p-6 shadow-sm hover:shadow-md transition-shadow relative">
      {/* Header: Avatar, Name, and Quote Icon */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="relative w-12 h-12 overflow-hidden rounded-xl bg-gray-100">
            {avatarSrc ?
              <Image
                src={avatarSrc}
                alt={author}
                fill
                className="object-cover"
              />
            : <div className="w-full h-full flex items-center justify-center bg-slate-200 text-slate-500">
                {author.charAt(0)}
              </div>
            }
          </div>

          {/* Author Info */}
          <div>
            <h4 className="font-bold text-slate-900 text-lg leading-tight">
              {author}
            </h4>
            <p className="text-xs text-slate-500 font-medium">{role}</p>
          </div>
        </div>

        {/* Decorative Quote Icon */}
        <Quote
          size={40}
          className="text-[#0a6847] opacity-10 rotate-180 absolute top-6 right-6"
          fill="currentColor"
        />
      </div>

      {/* Review Content */}
      <p className="text-slate-700 leading-relaxed text-[15px]">{text}</p>
    </div>
  );
};

export default ReviewCard_Warehouse;
