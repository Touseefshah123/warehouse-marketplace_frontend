"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import TypographyComponent from "@/components/common/TypographyComponent";
import ImageComponent from "@/components/common/ImageComponent";
import { Input } from "@/components/ui/input";
import ResetSuccess from "./ResetSuccess";
import ResetButton from "@/components/common/authForms/ResetButton";

const ResetPasswordCard = () => {
  const [email, setEmail] = useState("");
  const router = useRouter();
  const [success, setSuccess] = useState(false);
  const handleClose = () => {
    router.back();
  };

  const handleSubmit = () => {
    setSuccess(true);

    // TODO: API integration
    // router.push("/reset-success");
  };
  if (success) {
    return <ResetSuccess />;
  }
  return (
    <div
      className="
    relative max-w-90   max-h-100  min-w-65  bg-whiterounded-[24px] p-6 flex flex-col gap-6 "
      style={{
        borderRadius: "20px",
        boxShadow: "0px 25px 50px -12px #00000040",
      }}
    >
      {/* Close Button */}
      <button
        onClick={handleClose}
        className="
          absolute
          top-4
          right-4
          w-9
          h-9
          rounded-[10px]
          flex
          items-center
          justify-center
        
    
          
        "
      >
        <ImageComponent
          source="/auth/register/x.svg"
          altText="Close"
          width={20}
          height={20}
          withContainer={false}
        />
      </button>

      {/* Top Icon */}
      <div className="flex justify-center">
        <div
          className="
            rounded-full
            
            flex
            items-center
            justify-center
          "
        >
          <ImageComponent
            source="/auth/register/key-round.svg"
            altText="Key Icon"
            width={72}
            height={72}
            withContainer={false}
          />
        </div>
      </div>

      {/* Title */}
      <TypographyComponent
        className="
          text-center
          text-[24px]
          font-bold
          leading-8
          text-[#006747]
        "
      >
        Reset Your Password
      </TypographyComponent>

      {/* Description */}
      <TypographyComponent
        className="
          text-center
          text-[16px]
          font-Inter
          leading-6
          text-[#F4F7F6]
]
        "
      >
        Enter your email address, we’ll send you <br /> a link to reset your
        password.
      </TypographyComponent>

      {/* Email Field */}
      <div className="flex flex-col gap-2">
        <TypographyComponent
          className="
            text-[14px]
            font-medium
            text-[#006747]
          "
        >
          Email
        </TypographyComponent>

        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="
            h-9
            text-[14px]
            font-normal
            rounded-md
            py-1
            px-3
            bg-[#F4F7F6]
            border
            border-[#DDDDDD]
            placeholder:text-[#1A2B23]
            placeholder:opacity-50
          "
        />
      </div>

      {/* Submit Button */}
      <ResetButton
        onClick={handleSubmit}
        disabled={!email}
        text="Send Password Reset Link"
      />
    </div>
  );
};

export default ResetPasswordCard;
