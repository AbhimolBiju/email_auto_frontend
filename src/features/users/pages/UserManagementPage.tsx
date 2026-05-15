import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUserDispatch, useUserSelector } from "../hooks/hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, CheckCircle2, X } from "lucide-react";
import { InputField } from "../components/InputField";
import { SelectField } from "../components/SelectField";
import { Button } from "../components/Button";
import {
  useAddUserMutation,
  useUpdateUserMutation,
  userFormSchema,
  type UserFormValues,
  type User,
} from "../statemanagement/state";

export const UserManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useUserDispatch();
  const isModalOpen = useUserSelector((state) => state.isModalOpen);
  const lastActionStatus = useUserSelector((state) => state.lastActionStatus);

  const userToEdit = (location.state as { user?: User })?.user;
  const isEditMode = !!userToEdit;

  const addUserMutation = useAddUserMutation();
  const updateUserMutation = useUpdateUserMutation();
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      firstName: isEditMode ? userToEdit.first_name : "Saud",
      lastName: isEditMode ? userToEdit.last_name : "Ismail",
      role: isEditMode ? userToEdit.role : "sales_manager",
      mobile: isEditMode ? userToEdit.mobile : "+971524118600",
      email: isEditMode ? userToEdit.email : "saudismail89@gmail.com",
      gender: isEditMode ? userToEdit.gender : "Male",
      modifiedOn: "2026-04-21",
    },
  });

  // Update form when userToEdit changes
  useEffect(() => {
    if (isEditMode && userToEdit) {
      setValue("firstName", userToEdit.first_name);
      setValue("lastName", userToEdit.last_name);
      setValue("role", userToEdit.role);
      setValue("mobile", userToEdit.mobile);
      setValue("email", userToEdit.email);
      setValue("gender", userToEdit.gender);
    }
  }, [isEditMode, userToEdit, setValue]);

  // const onSubmit = (data: UserFormValues) => {
  //   addUserMutation.mutate(data, {
  //     onSuccess: () => {
  //       dispatch({ type: "setLastActionStatus", payload: "success" });
  //       setTimeout(
  //         () => dispatch({ type: "setLastActionStatus", payload: "idle" }),
  //         3000,
  //       );
  //     },
  //   });
  // };

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 4500);
  };

  const onSubmit = async (data: UserFormValues) => {
    const payload = {
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      mobile: data.mobile.replace(/\s/g, ""), // remove spaces only
      gender: data.gender, // Keep original case from SelectField
      role: data.role.toLowerCase().replace(/\s/g, "_"), // Convert to snake_case if needed
    };

    console.log("Form submission with payload:", payload);

    try {
      if (isEditMode && userToEdit) {
        // Update existing user
        await updateUserMutation.mutate(
          { ...payload, userId: userToEdit.id },
          {
            onSuccess: () => {
              dispatch({ type: "setLastActionStatus", payload: "success" });
              showToast("success", "User updated successfully.");
              setTimeout(
                () =>
                  dispatch({ type: "setLastActionStatus", payload: "idle" }),
                3000,
              );
              navigate("/list-users");
            },
          },
        );
      } else {
        // Create new user
        await addUserMutation.mutate(payload, {
          onSuccess: () => {
            dispatch({ type: "setLastActionStatus", payload: "success" });
            showToast("success", "User created successfully.");
            setTimeout(
              () => dispatch({ type: "setLastActionStatus", payload: "idle" }),
              3000,
            );
            navigate("/list-users");
          },
        });
      }
    } catch (err) {
      let message =
        err instanceof Error
          ? err.message
          : `Unable to ${isEditMode ? "update" : "create"} user.`;

      // Parse common error messages and provide helpful hints
      if (message.toLowerCase().includes("already exists")) {
        message =
          "This email or phone number already exists. Please use unique values.";
      } else if (message.toLowerCase().includes("duplicate")) {
        message = "Duplicate entry detected. Email and phone must be unique.";
      } else if (
        message.toLowerCase().includes("html") ||
        message.includes("<!DOCTYPE")
      ) {
        message =
          "Server error occurred. Please check that all information is correct and try again.";
      } else if (
        message.toLowerCase().includes("500") ||
        message.toLowerCase().includes("internal")
      ) {
        message =
          "Server error. This might be due to duplicate email or phone number. Please try different values.";
      }

      console.error("Form submission error:", err);
      showToast("error", message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f6f9] p-4 md:p-8 font-sans text-[#333]">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[11px] font-semibold text-gray-400 mb-6 uppercase tracking-wider">
        <span className="hover:text-indigo-600 cursor-pointer">Home</span>
        <span>&gt;</span>
        <span className="hover:text-indigo-600 cursor-pointer">
          User Management
        </span>
        <span>&gt;</span>
        <span className="text-gray-900 font-bold">
          {isEditMode ? "Edit User" : "Add User"}
        </span>
      </nav>

      {/* Main Modal Card */}
      {isModalOpen && (
        <div className="max-w-4xl bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden transition-all">
          {/* Header */}
          <div className="p-6 md:p-8 flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {isEditMode ? "Edit User" : "Add User"}
              </h1>
              <p className="text-sm text-gray-500 font-medium mt-1">
                {isEditMode
                  ? "Update user details and role"
                  : "Add Users & Assign a role"}
              </p>
            </div>
            <button
              onClick={() => dispatch({ type: "toggleModal" })}
              className="group p-1"
            >
              <X className="w-7 h-7 bg-gray-500 group-hover:bg-gray-600 text-white rounded-full p-1.5 transition-colors" />
            </button>
          </div>

          {/* Success Notification */}
          {lastActionStatus === "success" && (
            <div className="mx-8 mb-6 p-4 bg-green-50 text-green-700 rounded-lg flex items-center gap-3 text-sm border border-green-100 animate-in slide-in-from-top-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span className="font-semibold">
                {isEditMode
                  ? "User successfully updated!"
                  : "User successfully assigned!"}
              </span>
            </div>
          )}

          {/* Form Content */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-8 pt-0 space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {/* Row 1 */}
              <InputField
                label="First Name"
                {...register("firstName")}
                error={errors.firstName}
              />
              <InputField
                label="Last Name"
                {...register("lastName")}
                error={errors.lastName}
              />

              {/* Row 2 - Selective width as per image */}
              <div className="md:col-span-1">
                <SelectField
                  label="Select Role"
                  options={[
                    { value: "sales_manager", label: "Sales Manager" },
                    { value: "superadmin", label: "Superadmin" },
                    { value: "general_manager", label: "General Manager" },
                    {
                      value: "operations_manager",
                      label: "Operations Manager",
                    },
                    { value: "department_head", label: "Department Head" },
                    { value: "underwriter", label: "Underwriter" },
                    { value: "telecallers", label: "Telecallers" },
                    { value: "customers", label: "Customers" },
                    { value: "accounts", label: "Accounts" },
                  ]}
                  {...register("role")}
                  error={errors.role}
                />
              </div>
              <div className="hidden md:block"></div>

              {/* Row 3 */}
              <InputField
                label="Mobile"
                {...register("mobile")}
                error={errors.mobile}
              />
              <InputField
                label="Email"
                {...register("email")}
                error={errors.email}
              />

              {/* Row 4 */}
              <SelectField
                label="Gender"
                options={[
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                ]}
                {...register("gender")}
                error={errors.gender}
              />

              <div className="flex flex-col gap-1.5 relative">
                <label className="text-sm font-medium text-gray-500">
                  Modified on
                </label>
                <div className="relative">
                  <input
                    type="date"
                    className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all text-gray-700"
                    {...register("modifiedOn")}
                  />
                  <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
                {errors.modifiedOn && (
                  <span className="text-xs text-red-500 font-medium">
                    {errors.modifiedOn.message}
                  </span>
                )}
              </div>
            </div>

            {/* Form Buttons */}
            <div className="flex gap-4 pt-6 border-t border-gray-50">
              <Button
                type="submit"
                isLoading={
                  isEditMode
                    ? updateUserMutation.isPending
                    : addUserMutation.isPending
                }
                className="min-w-35 bg-indigo-500 shadow-md shadow-indigo-100"
              >
                {isEditMode ? "Update User" : "Assign Now"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="min-w-35"
                onClick={() => reset()}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div
          className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl px-5 py-4 shadow-xl text-sm font-semibold text-white transition-all max-w-md ${
            toast.type === "success" ? "bg-emerald-600" : "bg-rose-600"
          }`}
        >
          <p className="break-words whitespace-pre-wrap">{toast.message}</p>
          {toast.type === "error" && (
            <p className="text-xs mt-2 opacity-90">
              💡 Tip: Check that email and phone number are unique
            </p>
          )}
        </div>
      )}

      {!isModalOpen && (
        <div className="flex flex-col items-center justify-center h-80 bg-white rounded-xl border-2 border-dashed border-gray-200 max-w-4xl mx-auto shadow-sm">
          <div className="bg-gray-50 p-4 rounded-full mb-4">
            <CheckCircle2 className="w-10 h-10 text-gray-300" />
          </div>
          <h2 className="text-lg font-bold text-gray-700">Form Closed</h2>
          <p className="text-gray-400 mb-6">
            User management data has been saved locally.
          </p>
          <Button onClick={() => dispatch({ type: "toggleModal" })}>
            Add New User
          </Button>
        </div>
      )}
    </div>
  );
};
