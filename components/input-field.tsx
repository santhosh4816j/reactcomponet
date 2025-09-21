"use client"

import React, { useState } from "react"
import { cn } from "@/lib/utils"
import { Eye, EyeOff, X, Loader2 } from "lucide-react"

export interface InputFieldProps {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  variant?: "filled" | "outlined" | "ghost"
  size?: "sm" | "md" | "lg"
  type?: "text" | "password" | "email" | "number"
  clearable?: boolean
  loading?: boolean
  className?: string
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value,
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled = false,
      invalid = false,
      variant = "outlined",
      size = "md",
      type = "text",
      clearable = false,
      loading = false,
      className,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const [internalValue, setInternalValue] = useState(value || "")

    const isControlled = value !== undefined
    const inputValue = isControlled ? value : internalValue

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalValue(e.target.value)
      }
      onChange?.(e)
    }

    const handleClear = () => {
      const syntheticEvent = {
        target: { value: "" },
        currentTarget: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>

      if (!isControlled) {
        setInternalValue("")
      }
      onChange?.(syntheticEvent)
    }

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword)
    }

    const inputType = type === "password" && showPassword ? "text" : type
    const hasError = invalid || !!errorMessage

    // Size classes
    const sizeClasses = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-3 text-sm",
      lg: "h-12 px-4 text-base",
    }

    // Variant classes
    const variantClasses = {
      filled: cn(
        "bg-muted border border-transparent",
        "focus:bg-background focus:border-ring",
        hasError && "border-destructive focus:border-destructive",
        disabled && "bg-muted/50",
      ),
      outlined: cn(
        "bg-background border border-input",
        "focus:border-ring",
        hasError && "border-destructive focus:border-destructive",
        disabled && "bg-muted/20",
      ),
      ghost: cn(
        "bg-transparent border border-transparent",
        "focus:bg-background focus:border-ring",
        hasError && "border-destructive focus:border-destructive",
      ),
    }

    const labelSizeClasses = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-sm",
    }

    return (
      <div className={cn("space-y-2", className)}>
        {label && (
          <label
            className={cn(
              "block font-medium text-foreground",
              labelSizeClasses[size],
              disabled && "text-muted-foreground",
            )}
          >
            {label}
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            value={inputValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            className={cn(
              "w-full rounded-md transition-colors",
              "focus:outline-none focus:ring-2 focus:ring-ring/20",
              "placeholder:text-muted-foreground",
              sizeClasses[size],
              variantClasses[variant],
              disabled && "cursor-not-allowed opacity-50",
              // Add padding for icons
              (type === "password" || clearable || loading) && "pr-10",
            )}
            aria-invalid={hasError}
            aria-describedby={
              hasError ? `${props.id || "input"}-error` : helperText ? `${props.id || "input"}-helper` : undefined
            }
            {...props}
          />

          {/* Icons container */}
          {(type === "password" || clearable || loading) && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {loading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}

              {clearable && inputValue && !loading && (
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={disabled}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Clear input"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              {type === "password" && !loading && (
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  disabled={disabled}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Helper text or error message */}
        {(helperText || errorMessage) && (
          <p
            id={hasError ? `${props.id || "input"}-error` : `${props.id || "input"}-helper`}
            className={cn("text-xs", hasError ? "text-destructive" : "text-muted-foreground")}
          >
            {errorMessage || helperText}
          </p>
        )}
      </div>
    )
  },
)

InputField.displayName = "InputField"
