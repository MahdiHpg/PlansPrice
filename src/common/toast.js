import { toast, Zoom } from "react-toastify";

export const SuccessToast = (toastText) => {
  return toast.success(toastText, {
    position: "top-center",
    autoClose: 2700,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Zoom,
  });
};
