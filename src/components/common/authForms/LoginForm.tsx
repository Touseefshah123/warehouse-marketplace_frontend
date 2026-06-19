"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageComponent from "@/components/common/ImageComponent";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import FlxLogo from "../icons/FlxLogo";

const LoginForm = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    router.push("/dashboard");
  };

  const handleForgotPassword = () => {
    router.push("/reset");
  };

  const handleCreateAccount = () => {
    router.push("/register");
  };

  return (
    <div
      className="bg-white flex flex-col md:w-full max-w-[384px] lg:w-[384px] max-h-[540px]  p-6 gap-6 rounded-3xl"
      style={{
        borderRadius: "24px",
        boxShadow: "0px 4px 6px -4px #0000001A, 0px 10px 15px -3px #0000001A",
      }}
    >
      {/* Logo */}
      <div className="flex items-center justify-center">
        <FlxLogo width="100px" height="32px" />
      </div>

      {/* Title */}
      <TypographyComponent className="font-sans font-bold text-[18px] leading-7 text-center text-[#006747]">
        Login to your account
      </TypographyComponent>

      {/* Email Input */}
      <div className="flex flex-col w-[336px] gap-2">
        <TypographyComponent className="font-sans font-medium text-sm leading-5 tracking-[0px] text-[#006747]">
          Email
        </TypographyComponent>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-9 px-3 py-1 bg-[#F4F7F6] border border-[#DDDDDD] rounded-md text-[#1A2B23] font-sans font-normal text-sm leading-5 tracking-[0px] placeholder:text-[#1A2B23] placeholder:opacity-50 outline-none focus:border-[#006747]"
        />
      </div>

      {/* Password Input */}
      <div className="flex flex-col w-[336px] gap-2">
        <TypographyComponent className="font-sans font-medium text-sm leading-5 tracking-[0px] text-[#006747]">
          Password
        </TypographyComponent>
        <div className="relative w-full">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-9 px-3 py-1 pr-10 bg-[#F4F7F6] border border-[#DDDDDD] rounded-md text-[#1A2B23] font-sans font-normal text-sm leading-5 tracking-[0px] placeholder:text-[#1A2B23] placeholder:opacity-50 outline-none focus:border-[#006747]"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00553A]"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      {/* Login Button */}
      <Button
        onClick={handleLogin}
        className="lg:w-84 h-10 px-6 rounded-[10px] font-medium text-sm leading-5 tracking-[0px] bg-[#006747] text-white hover:bg-[#005239] border-0"
      >
        Login
      </Button>

      {/* Forgot Password Frame */}
      <div className="flex justify-center lg:w-84 lg:h-8 border-[#DDDDDD]">
        <button
          onClick={handleForgotPassword}
          className="max-w-34 h-8 px-2 rounded-[10px] bg-transparent font-sans font-medium text-sm leading-5 tracking-[0px] text-[#006747] hover:underline"
        >
          Forgot password?
        </button>
      </div>

      {/* Sign Up Frame */}
      <div className="flex flex-col items-center lg:w-84 gap-4 pt-4 border-t border-[#DDDDDD]">
        <TypographyComponent className="font-sans font-bold text-xs leading-4 tracking-[0px] text-center text-[#006747]">
          Don&apos;t have an account?
        </TypographyComponent>
        <Button
          onClick={handleCreateAccount}
          variant="outline"
          className="lg:w-46.5 lg:h-10 px-6 rounded-[10px] font-sans font-medium text-sm leading-5 tracking-[0px] text-[#006747] border border-[#006747] bg-transparent hover:bg-[#006747] hover:text-[#F4F7F6]"
        >
          Create Your Account
        </Button>
      </div>
    </div>
  );
};

export default LoginForm;
