import { useAppDispatch } from "@/redux/hooks";
import { logoutUser } from "@/redux/features/AuthUser";
import { LogOut } from "lucide-react";

const LogoutButton = () => {
  const dispatch = useAppDispatch();
  return (
    <button
      onClick={() => dispatch(logoutUser())}
      className="flex w-full items-center gap-2 rounded-md text-sm font-medium text-red-500 transition-colors hover:text-red-600"
    >
      <LogOut className="h-4 w-4" />
      Log out
    </button>
  );
};

export default LogoutButton;
