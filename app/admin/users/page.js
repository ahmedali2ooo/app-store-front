"use client";
import React, { useEffect, useState } from "react";
import { fetchUsers } from "@/lib/actions/usersAction";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Pagination from "@/components/admin/Pagination";
import { getInitials } from "@/lib/utils";
import {
  deleteUser,
  updatingUserRole,
  updatingUserStatus,
} from "@/lib/actions/auth";
import { toast } from "@/hooks/use-toast";

const Page = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      const data = await fetchUsers(page);

      setUsers(data.data);
      setMeta(data.meta);
    };

    loadUsers();
  }, [page]);

  const deleteOneUser = async (id) => {
    const result = await deleteUser(id);

    if (result.success) {
      toast({
        title: "Success",
        description: "You have successfully delete this User",
      });
      const users = await fetchUsers();
      setUsers(users.data);
    } else {
      toast({
        title: `Error`,
        description:
          result.error ?? "An Error occurred while deleting this User",
        variant: "destructive",
      });
    }
  };

  const changeUserStatus = async (id) => {
    const result = await updatingUserStatus(id);

    if (result.success) {
      toast({
        title: "Success",
        description: "You have successfully update the status for this User",
      });
      const users = await fetchUsers();
      setUsers(users.data);
    } else {
      toast({
        title: `Error`,
        description:
          result.error ?? "An Error occurred while updating status this User",
        variant: "destructive",
      });
    }
  };

  const changeRole = async (id) => {
    const result = await updatingUserRole(id);

    if (result.success) {
      toast({
        title: "Success",
        description: "You have successfully update the status for this User",
      });
      const users = await fetchUsers();
      setUsers(users.data);
    } else {
      toast({
        title: `Error`,
        description:
          result.error ?? "An Error occurred while updating status this User",
        variant: "destructive",
      });
    }
  };

  return (
    <section className="w-full rounded-xl bg-white p-7">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-xl font-bold"> All Users</h2>
      </div>
      <div className="mt-7 w-full overflow-hidden">
        <table className="w-full">
          <thead className="bg-light-300 rounded-xl w-full">
            <tr>
              <td>Name</td>
              <td>Date Joined</td>
              <td>Role</td>

              <td>Action</td>
            </tr>
          </thead>
          <tbody>
            {users?.map((user) => (
              <tr key={user._id}>
                <td>
                  <div className="flex flex-row gap-3 rounded-50 cursor-pointer">
                    <Avatar>
                      <AvatarFallback className="bg-amber-100">
                        {getInitials(user.name || "")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col max-md:hidden ">
                      <p className="font-semibold text-dark-200">{user.name}</p>
                      <p className="text-light-500 text-xs">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td>{user.createdAt.toString().slice(0, 10)}</td>
                <td>
                  <div className="relative group inline-block">
                    <Button
                      className={`${
                        user.role === "user"
                          ? "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 "
                          : "bg-green-600 text-white hover:bg-green-700 active:bg-green-800"
                      }`}
                      onClick={() => changeRole(user._id)}
                    >
                      role: {user.role}
                    </Button>

                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-black text-white text-xs rounded px-2 py-1 z-10 whitespace-nowrap">
                      Make him: {user.role === "admin" ? "user" : "admin"}
                    </span>
                  </div>
                </td>

                {/* <td>{user.active ? "Active" : "non Active"}</td> */}
                <td className="flex items-center justify-center pt-7">
                  <div className="flex gap-5">
                    <div className="w-1/2">
                      <Button
                        className={`${
                          user.active
                            ? "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 "
                            : "disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-pointer"
                        }`}
                        onClick={() => changeUserStatus(user._id)}
                      >
                        {user.active ? "Active" : "Non Active"}
                      </Button>
                    </div>

                    <div className="w-1/2">
                      <Button
                        variant="destructive"
                        onClick={() => deleteOneUser(user._id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} setPage={setPage} meta={meta} />
      <div className="flex align-center justify-center">
        <h3 className="text-l font-bold">
          Page Number {meta.currentPage} of {meta.noOfPages}
        </h3>
      </div>
    </section>
  );
};

export default Page;
