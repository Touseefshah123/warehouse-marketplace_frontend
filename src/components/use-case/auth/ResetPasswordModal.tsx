import { X } from 'lucide-react'; // Using lucide for the close icon
import { Icon_Key } from '@/lib/imports/assets';

const ResetPasswordModal = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-xl p-10 flex flex-col items-center">

                {/* Close Button */}
                <button className="absolute top-8 right-8 text-gray-400 hover:text-gray-600">
                    <X size={24} />
                </button>

                {/* Key Icon */}
                <div className="mb-6">
                    <Icon_Key size={80} color="#006747" />
                </div>

                {/* Text Content */}
                <h1 className="text-3xl font-bold text-[#006747] mb-4 text-center">
                    Reset Your Password
                </h1>
                <p className="text-gray-600 text-center text-lg leading-relaxed mb-8">
                    Enter your email address, we'll send you <br /> a link to reset your password.
                </p>

                {/* Form */}
                <form className="w-full">
                    <div className="mb-6">
                        <label className="block text-[#006747] font-semibold mb-2 ml-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full h-14 px-4 bg-[#F4F7F6] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#006747] transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full h-14 bg-[#006747] text-white font-semibold rounded-xl hover:bg-[#004d35] transition-colors"
                    >
                        Send Password Reset Link
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPasswordModal;