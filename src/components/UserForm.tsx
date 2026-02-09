import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema, type UserFormData } from "../config/userSchema";
import type { User } from "../types/User";

type Props = {
  onSubmit: (user: User) => void;
  selectedUser?: User | null;
};

export default function UserForm({ onSubmit, selectedUser }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<UserFormData>({
      resolver: zodResolver(userSchema),
      defaultValues: selectedUser || {},
    });

  // populate form when editing
  useEffect(() => {
    if (selectedUser) {
      reset(selectedUser);
    } else {
      reset({
        firstName: "",
        lastName: "",
        phone: "",
        email: ""
      });
    }
  }, [selectedUser, reset]);

  const submitHandler = (data: UserFormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded shadow">
      <input className="border p-2" placeholder="First Name" {...register("firstName")} />
      <p className="text-red-500">{errors.firstName?.message}</p>

      <input className="border p-2" placeholder="Last Name" {...register("lastName")} />
      <p className="text-red-500">{errors.lastName?.message}</p>

      <input className="border p-2" placeholder="Phone" {...register("phone")} />
      <p className="text-red-500">{errors.phone?.message}</p>

      <input className="border p-2" placeholder="Email" {...register("email")} />
      <p className="text-red-500">{errors.email?.message}</p>

     <button
  className="bg-blue-600 text-white px-4 py-2 rounded-md col-span-full mx-auto block text-sm w-28"
>
  {selectedUser ? "Update" : "Save"}
</button>


    </form>
  );
}
