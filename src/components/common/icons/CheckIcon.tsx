import ImageComponent from "@/components/common/ImageComponent";

export const CheckIcon = () => {
  return (
    <ImageComponent
      source="/auth/register/check.svg"
      altText="Completed"
      width={19}
      height={19}
      withContainer={false}
    />
  );
};

export default CheckIcon;
