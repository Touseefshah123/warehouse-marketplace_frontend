"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import TypographyComponent from "@/components/common/TypographyComponent";
import ImageComponent from "@/components/common/ImageComponent";
import { Input } from "@/components/ui/input";

import ResetButton from "@/components/common/authForms/ResetButton";

const ResetSuccess = () => {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  const handleSubmit = () => {
    router.push("/login");


    // TODO: API integration
    // router.push("/reset-success");
  };

  return (
    <div
      className="
    relative max-w-90   max-h-100  min-w-65 
    bg-white
    rounded-[24px]
    p-6
    flex
    flex-col
    gap-6 "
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
            source="/auth/register/circle-check-big.svg"
            altText="Key circle"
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
        Link Sent
      </TypographyComponent>

      {/* Description */}
      <TypographyComponent
        className="
          text-center
          text-[16px]
          leading-6
          text-[#1A2B23]
        "
      >
        Please check your email address and <br />
        follow the instructions to reset your
        <br /> account password
      </TypographyComponent>

      {/* Styled Section with Icon */}
      <div
        className="
          flex items-center gap-2
          max-w-78 max-h-16
          rounded-3xl
          p-3 px-4
          border border-[#DDDDDD]
          relative
        "
        style={{
          background: "rgba(255, 184, 0, 0.1)",
          position: "relative",
        }}
      >
        {/* Left Icon */}
        <ImageComponent
          source="/auth/register/alert.svg"
          altText="Alert Icon"
          width={40}
          height={40}
          withContainer={false}
        />

        {/* Text */}
        <TypographyComponent className="text-[14px] font-medium text-[#1A2B23] leading-5">
          Make sure to check your spam folder, <br /> in case you did not
          receive the email.
        </TypographyComponent>
      </div>

      {/* Submit Button */}
      <ResetButton
        onClick={handleSubmit}
        disabled={!email}
        text="Back to Login"
      />
    </div>
  );
};

export default ResetSuccess;
