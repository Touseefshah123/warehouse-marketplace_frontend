"use client";

import ImageComponent from "@/components/common/ImageComponent";
import { CONTENT } from "@/lib/constants";
import SearchBarComponent from "@/components/common/SearchBarComponent";
import SelectComponent from "@/components/common/SelectComponent";
import { Button } from "@/components/ui/button";
import ArrowRight from "../../../../common/icons/ArrowRight";
import TickIcon from "../../../../common/icons/TickIcon";
import TypographyComponent from "@/components/common/TypographyComponent";
import FadeIntoView from "@/components/common/animations/FadeIntoView";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { STORAGE_TYPE_OPTIONS } from "@/lib/constants/auth.constants";

const TAGS: string[] = [
  "Verified Warehouses",
  "Monthly Billing",
  "Insured & Compliant",
  "GCC Ready",
]

interface FormState {
  location: string;
  storageType: string;
  capacity: string;
  duration: string;
}

type StringFields = keyof FormState;

const INITIAL_FORM_STATE: FormState = {
  location: "",
  storageType: "",
  capacity: "",
  duration: "",
};

const INITIAL_ERRORS_STATE: Record<StringFields, string> = {
  location: "",
  storageType: "",
  capacity: "",
  duration: "",
};

const VALIDATION_RULES = {
  location: [
    { test: (v: string) => v.trim().length > 0, message: "Location is required." },
  ],
  storageType: [
    { test: (v: string) => v.trim().length > 0, message: "Storage Type is required." },
  ],
  capacity: [
    { test: (v: string) => v.trim().length > 0, message: "Capacity is required." },
  ],
  duration: [
    { test: (v: string) => v.trim().length > 0, message: "Duration is required." },
  ],
}

// ─── Validate a single field ──────────────────────────────────────────────────

function validateField(field: StringFields, value: string, form: FormState): string {
  for (const rule of VALIDATION_RULES[field]) {
    if (!rule.test(value)) return rule.message;
  }
  return "";
}

// ─── Validate all fields ──────────────────────────────────────────────────────

function validateAll(form: FormState): Record<StringFields, string> {
  const stringFields = Object.keys(VALIDATION_RULES) as StringFields[];
  const errors = {} as Record<StringFields, string>;
  for (const field of stringFields) {
    errors[field] = validateField(field, form[field], form);
  }
  return errors;
}

const Hero = () => {

  const router = useRouter();

  const [form, setForm] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<Record<StringFields, string>>(INITIAL_ERRORS_STATE);

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value, form) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // const errors = validateAll(form);
    // setErrors(errors);
    // if (Object.values(errors).some((e) => e !== "")) {
    //   return
    // };

    if (!form.capacity && !form.duration && !form.location && !form.storageType) {
      router.push("/search");
    } else {
      const query = new URLSearchParams();
      if (form.location) query.set("location", form.location);
      if (form.storageType) query.set("storageType", form.storageType);
      if (form.capacity) query.set("capacity", form.capacity);
      if (form.duration) query.set("duration", form.duration);
      router.push(`/search?${query.toString()}`);
    }
  };

  return (
    <FadeIntoView>
      <div className="relative">
        <ImageComponent
          priority
          source="/home/hero.webp"
          width={1200}
          height={440}
          objectFit="cover"
          className="w-full h-110 rounded-2xl"
          altText={CONTENT.HOME.HERO.IMAGE_ALT}
        />
        <div className="absolute left-[50%] -translate-x-1/2 bg-white top-5 lg:top-80 max-w-247.5 w-[90%] rounded-2xl p-6 shadow-md flex flex-col gap-6">
          <div className="flex flex-col gap-4 items-center">
            <TypographyComponent
              variant="h1"
              className="text-primary font-bold text-5xl text-center"
            >
              {/* {CONTENT.HOME.HERO.TITLE} */}
              Flexible Warehouse Space.
            </TypographyComponent>
            <TypographyComponent className="text-primary font-bold text-2xl text-center">
              {/* {CONTENT.HOME.HERO.SUB_TITLE} */}
              {/* Fast. Easy. Transparent. */}
              When You Need It. Where You Need It.
            </TypographyComponent>
            <TypographyComponent variant="body-large" className=" text-center">
              {/* {CONTENT.HOME.HERO.DESCRIPTION} */}
              Book verified warehouse space on-demand — no long-term contracts, no complex negotiations.
            </TypographyComponent>
            <div className="flex w-full justify-center items-center gap-8 flex-wrap">
              {TAGS.map((tag) => {
                return (
                  <span key={tag} className="flex gap-2 items-center">
                    <TickIcon />
                    <span className="font-medium">{tag}</span>
                  </span>
                );
              })}
            </div>
          </div>
          <div className="gap-4 flex flex-col">
            <SearchBarComponent
              value={form.location}
              onValueChange={(value) => handleChange("location", value)}
              placeholder="Where do you need space?"
              className="w-full"
            />
            <div className="flex flex-wrap gap-3 lg:flex-nowrap lg:gap-4">
              <SelectComponent
                value={form.storageType}
                onValueChange={(value) => handleChange("storageType", value)}
                className="flex-1 min-w-[140px]"
                placeholder="Storage Type"
                // options={STORAGE_TYPE_OPTIONS.map(
                //   (type) => ({ value: type, label: type }),
                // )}
                options={STORAGE_TYPE_OPTIONS}
              />
              <SelectComponent
                value={form.capacity}
                onValueChange={(value) => handleChange("capacity", value)}
                className="flex-1 min-w-[140px]"
                placeholder="Capacity"
                options={CONTENT.HOME.HERO.OPTIONS.CAPACITY.map((capacity) => ({
                  value: capacity,
                  label: capacity,
                }))}
              />
              <SelectComponent
                value={form.duration}
                onValueChange={(value) => handleChange("duration", value)}
                className="flex-1 min-w-[140px]"
                placeholder="Duration"
                options={CONTENT.HOME.HERO.OPTIONS.DURATION.map((duration) => ({
                  value: duration,
                  label: duration,
                }))}
              />
              <Button onClick={handleSubmit} className="w-full lg:flex-1 flex gap-2 py-4.5" variant={"default"}>
                <span>Search Warehouses</span>
                <span>
                  <ArrowRight />
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </FadeIntoView>
  );
};

export default Hero;
