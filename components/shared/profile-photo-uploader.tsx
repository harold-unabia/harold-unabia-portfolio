"use client"

import { ImageIcon, Upload } from "lucide-react"
import Image from "next/image"
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const ACCEPTED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
] as const

const MAX_FILE_SIZE = 5 * 1024 * 1024

interface ProfilePhotoUploaderProps {
  fallbackSrc?: string
  alt?: string
  className?: string
}

export function ProfilePhotoUploader({
  fallbackSrc = "/profile-photo.jpg",
  alt = "Profile photo",
  className,
}: ProfilePhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fallbackFailed, setFallbackFailed] = useState(false)

  const errorId = useId()

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  const handleFile = useCallback((file?: File | null) => {
    if (!file) return

    if (
      !ACCEPTED_TYPES.includes(
        file.type as (typeof ACCEPTED_TYPES)[number],
      )
    ) {
      setError("Unsupported file type. Please use PNG, JPG, or WebP.")
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File is too large. Maximum size is 5 MB.")
      return
    }

    setError(null)

    setPreviewUrl((previousUrl) => {
      if (previousUrl) {
        URL.revokeObjectURL(previousUrl)
      }

      return URL.createObjectURL(file)
    })
  }, [])

  function openFilePicker() {
    inputRef.current?.click()
  }

  function handleInputChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    handleFile(event.target.files?.[0])
    event.target.value = ""
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)

    handleFile(event.dataTransfer.files?.[0])
  }

  const displaySrc = previewUrl ?? fallbackSrc
  const hasImage = Boolean(previewUrl) || !fallbackFailed

  return (
    <div className={cn("w-full", className)}>
      <div
        role="button"
        tabIndex={0}
        aria-label={
          hasImage
            ? "Change profile photo"
            : "Upload profile photo"
        }
        aria-describedby={error ? errorId : undefined}
        onClick={openFilePicker}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            openFilePicker()
          }
        }}
        onDragEnter={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={(event) => {
          event.preventDefault()
          setIsDragging(false)
        }}
        onDrop={handleDrop}
        className={cn(
          "group relative flex aspect-square w-full cursor-pointer",
          "items-center justify-center overflow-hidden rounded-2xl",
          "border-2 border-dashed bg-card text-center",
          "transition-colors",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-ring focus-visible:ring-offset-2",
          "focus-visible:ring-offset-background",
          isDragging
            ? "border-primary bg-accent"
            : "border-border hover:border-primary/60",
        )}
      >
        {hasImage ? (
          <>
            <Image
              src={displaySrc}
              alt={alt}
              fill
              priority
              unoptimized={Boolean(previewUrl)}
              sizes="(max-width: 640px) 100vw, 384px"
              className="object-cover object-center"
              onError={() => {
                if (!previewUrl) {
                  setFallbackFailed(true)
                }
              }}
            />

            <div
              className={cn(
                "pointer-events-none absolute inset-0 flex items-end",
                "bg-gradient-to-t from-black/65 via-transparent to-transparent",
                "opacity-0 transition-opacity duration-200",
                "group-hover:opacity-100",
                "group-focus-visible:opacity-100",
                isDragging && "opacity-100",
              )}
            >
              <div className="w-full p-5 text-left text-white">
                <p className="text-sm font-medium">
                  {isDragging
                    ? "Drop photo here"
                    : "Click or drag to change photo"}
                </p>

                <p className="mt-1 text-xs text-white/70">
                  PNG, JPG, or WebP up to 5 MB
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 px-6 py-8">
            <span
              className={cn(
                "flex size-12 items-center justify-center rounded-full",
                "transition-colors",
                isDragging
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {isDragging ? (
                <Upload className="size-6" aria-hidden="true" />
              ) : (
                <ImageIcon className="size-6" aria-hidden="true" />
              )}
            </span>

            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                {isDragging
                  ? "Drop your profile photo here"
                  : "Drag and drop your profile photo"}
              </p>

              <p className="text-xs text-muted-foreground">
                PNG, JPG, or WebP up to 5 MB
              </p>
            </div>

            <Button
              type="button"
              size="sm"
              onClick={(event) => {
                event.stopPropagation()
                openFilePicker()
              }}
            >
              <Upload className="size-4" aria-hidden="true" />
              Choose Photo
            </Button>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(",")}
          onChange={handleInputChange}
          className="sr-only"
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-3 text-sm font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  )
}