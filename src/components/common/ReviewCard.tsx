interface ReviewData {
  text: string;
  author: string;
  role: string;
}

const ReviewCard: React.FC<ReviewData> = ({ text, author, role }) => {
  return (
    <div className="flex flex-col justify-between px-6 py-8 text-left bg-white border border-gray-200 rounded-2xl shadow-sm w-full md:w-1/2 min-h-[300px] min-w-[430px]">
      <div>
        <p className="text-gray-900 font-bold text-xl leading-tight tracking-tight">
          {text}
        </p>
      </div>

      <div className="flex justify-between items-end mt-8">
        <div className="flex items-center gap-4">
          {/* Avatar Placeholder */}
          <div className="w-14 h-14 bg-[#D9D9D9] rounded-lg shrink-0" />

          <div className="flex flex-col">
            <span className="font-bold text-gray-900 text-[15px]">
              {author}
            </span>
            <span className="text-gray-500 text-sm leading-tight">{role}</span>
          </div>
        </div>

        {/* Decorative Quote Icon */}
        <div className="text-[#E6F4F1]">
          <svg width="48" height="38" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12M14.017 21H10.017V12L10.017 9C10.017 6.23858 12.2556 4 15.017 4H19.017M4.017 21L4.017 18C4.017 16.8954 4.91243 16 6.017 16H9.017C9.56928 16 10.017 15.5523 10.017 15V9C10.017 8.44772 9.56928 8 9.017 8H5.017C4.46472 8 4.017 8.44772 4.017 9V12M4.017 21H0.017V12L0.017 9C0.017 6.23858 2.25558 4 5.017 4H9.017" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
