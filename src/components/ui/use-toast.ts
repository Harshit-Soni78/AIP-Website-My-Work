// Inspired by react-hot-toast library
import * as React from "react"

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

// const TOAST_LIMIT = 1 // Marked as unused
// const TOAST_REMOVE_DELAY = 1000000 // Marked as unused

type ToastProps = {
  classNames?: {
    toast?: string
    title?: string
    description?: string
    loader?: string
    closeButton?: string
    cancelButton?: string
    actionButton?: string
  }
  className?: string
  description?: React.ReactNode
  duration?: number
  onDismiss?: (toast: ToasterToast) => void
  onAutoClose?: (toast: ToasterToast) => void
  important?: boolean
  action?: ToastActionElement
  cancel?: ToastActionElement
  promise?: Promise<unknown> // Use unknown instead of any for better type safety
  closeButton?: boolean
}

interface ToastActionElement extends React.HTMLAttributes<HTMLButtonElement> {
  label: string
}

// We use a custom event to tell the Toaster to show a toast.
const showToast = (toast: ToastProps) => {
  document.dispatchEvent(new CustomEvent("sonner-toast", { detail: toast }))
}

function toast(props: ToastProps) {
  showToast(props)
}

export { toast, type ToastProps, type ToastActionElement }