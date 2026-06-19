"use client";

import StyledDivider from "@/components/common/StyledDivider";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CloudUpload, Trash2, ImageIcon } from "lucide-react";
import { RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { deleteListingImageApi, getDraftListingApi, uploadListingImagesApi } from "@/api/seller(warehouse)/listing.api";
import { setCurrentStep, updateStepData, markStepCompleted, setListingId } from "@/redux/features/warehouse(seller)/newListingSlice";
import { toast } from "sonner";
import { useAppSelector } from "@/redux/hooks";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { Spinner } from "@/lib/imports/components";

// ─── Types ────────────────────────────────────────────────────────────────────

interface PreviewImage {
  id: string;
  file: File;
  previewUrl: string;
}

const MAX_IMAGES = 10;

// ─── Component ────────────────────────────────────────────────────────────────

const Step6_Media = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const listingId = useSelector((state: RootState) => state.newListing.listingId);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<PreviewImage[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [error, setError] = useState<string>("");
  const [dragOver, setDragOver] = useState(false);
  const [isLoading, setIsLoading] = useState(
    {
      uploading: false,
      deleting: false,
      saving: false
    }
  );

  useEffect(() => {
    async function fetchImages() {
      if (listingId) {
        const { media } = await getDraftListingApi(listingId)
        setImages(media.images.map((img: any) => ({
          id: img.id,
          file: new File([img.imageUrl], img.imageUrl, { type: "image/jpeg" }),
          previewUrl: img.imageUrl,
        })))
      }
    }

    fetchImages();
  }, [listingId]);

  // ─── Handlers ───────────────────────────────────────────────────────────────

  function processFiles(files: FileList | null) {
    if (!files) return;

    const incoming = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const remaining = MAX_IMAGES - images.length;

    if (incoming.length === 0) {
      setError("Please select valid image files.");
      return;
    }

    if (remaining <= 0) {
      setError(`You can upload a maximum of ${MAX_IMAGES} images.`);
      return;
    }

    setError("");

    const toAdd = incoming.slice(0, remaining).map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...toAdd]);
    setNewFiles((prev) => [...prev, ...incoming]);
  }

  function handleFileInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    processFiles(e.target.files);
    // reset so same file can be re-picked
    e.target.value = "";
  }

  function handleRemove(id: string) {
    const target = images.find((img) => img.id === id);
    if (target && target.previewUrl.startsWith("blob")) {
      setImages((prev) => prev.filter((img) => img.id !== id));
      setNewFiles((prev) => prev.filter((file) => file.name !== target.file.name));
      setError("");
    } else {
      if (target && target.id) {
        deleteImageFromCloudinary(target.id)
      }
    }
  }

  async function deleteImageFromCloudinary(id: string) {
    try {
      setIsLoading((prev) => ({ ...prev, deleting: true }));

      await deleteListingImageApi(listingId, id);

      toast.success("Image deleted successfully");
      setImages((prev) => prev.filter((img) => img.id !== id));
    } catch (error: any) {
      console.error("Error deleting image", error);
      setError("Failed to delete image");

      toast.error("Failed to delete image", {
        description: error.message
      });
    } finally {
      setError("");
      setIsLoading((prev) => ({ ...prev, deleting: false }));
    }
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(false);
    processFiles(e.dataTransfer.files);
  }

  function keepNewImagesOnly(array: File[]) {
    // keep all images for which previewurl starts with blob
    return array.filter((file) => file.name.startsWith("blob"));
  }

  const handleContinue = async () => {
    if (images.length === 0) {
      setError("Please upload at least one image before continuing.");
      return;
    }
    setError("");

    try {
      setIsLoading((prev) => ({ ...prev, uploading: true }));

      if (listingId && newFiles.length > 0) {
        const response = await uploadListingImagesApi(listingId, newFiles);

        dispatch(updateStepData({ step: "step6", data: { images: response.images } }))
        dispatch(markStepCompleted(6));
        dispatch(setCurrentStep(7));

        toast.success("Media uploaded successfully");

        router.push("/business/listings/new/7");
      } else {
        router.push("/business/listings/new/7");
      }

    } catch (error) {
      console.error("Error uploading media:", error);
      setError("Failed to upload media. Please try again.");
    } finally {
      setIsLoading((prev) => ({ ...prev, uploading: false }));
    }
  };

  async function handleSaveAsDraft() {
    // if (listingId) {

    //   const res = await getDraftListingApi(listingId);
    //   console.log(res);
    // }

    // console.log("filtered images in draft: ", keepNewImagesOnly(images))
  }

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900">Media</h2>
          <span className="text-sm text-slate-400 font-medium">
            {images.length} / {MAX_IMAGES} images
          </span>
        </div>
        <StyledDivider />
      </div>

      <div className="space-y-6">
        {/* Upload Zone + Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {/* Upload Trigger */}
          {images.length < MAX_IMAGES && (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`aspect-square border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all
                ${dragOver
                  ? "border-[#0a6847] bg-[#0a6847]/5 scale-[0.98]"
                  : "border-[#0a6847]/40 hover:border-[#0a6847] hover:bg-slate-50"
                }`}
            >
              <CloudUpload
                size={28}
                className={`transition-colors ${dragOver ? "text-[#0a6847]" : "text-[#0a6847]/60"}`}
              />
              <span className="text-[11px] text-slate-400 text-center leading-tight px-2">
                Click or drag to upload
              </span>
            </div>
          )}

          {/* Image Previews */}
          {images.map((img) => (
            <div
              key={img.id}
              className="relative aspect-square rounded-xl overflow-hidden border border-slate-100 group shadow-sm"
            >
              <img
                src={img.previewUrl}
                alt={img.previewUrl}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200" />
              {/* Delete */}
              <button
                onClick={() => handleRemove(img.id)}
                disabled={isLoading.saving || isLoading.deleting || isLoading.uploading}
                className="absolute top-2 right-2 w-7 h-7 bg-red-600 text-white rounded-lg flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
              >
                {isLoading.deleting ? <Spinner size="sm" /> : <Trash2 size={13} />}
              </button>
              {/* File name */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-2 translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-white text-[10px] truncate">{img.file.name}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileInputChange}
        />

        {/* Empty state hint */}
        {images.length === 0 && (
          <div className="flex flex-col items-center justify-center py-6 gap-2 text-slate-400">
            <ImageIcon size={36} strokeWidth={1.2} />
            <p className="text-sm">No images uploaded yet</p>
            <p className="text-xs">Upload up to {MAX_IMAGES} images of your facility</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-red-500 text-xs ml-1 animate-in fade-in slide-in-from-top-1 duration-300">
            {error}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4">
          <button
            onClick={handleSaveAsDraft}
            disabled={isLoading.saving || isLoading.deleting || isLoading.uploading}
            className="px-8 py-3 border border-[#0a6847] text-[#0a6847] rounded-xl font-medium hover:bg-slate-50 transition-colors">
            {isLoading.saving ? <DotLoader color="default" size="sm" /> : "Save as Draft"}
          </button>
          <button
            onClick={handleContinue}
            disabled={isLoading.saving || isLoading.deleting || isLoading.uploading}
            className="px-12 py-3 bg-[#0a6847] text-white rounded-xl font-medium hover:bg-[#085a35] transition-colors shadow-sm"
          >
            {isLoading.uploading ? <DotLoader color="white" size="sm" /> : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step6_Media;
