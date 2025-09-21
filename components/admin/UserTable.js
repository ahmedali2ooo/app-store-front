"use client";
import React, { useState } from "react";
import Search from "@/components/admin/Search";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Pagination from "./Pagination";
import { getInitials } from "@/lib/utils";

const UserTable = ({ data, session }) => {
  const [page, setPage] = useState(1);

  return (
    <section className="w-full rounded-xl bg-white p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold"> All Users</h2>
      </div>
      <div className="mt-7 w-full overflow-hidden">
        <table className="w-full">
          <thead className="bg-light-300 rounded-xl w-full">
            <tr>
              <td>Name</td>
              <td>Date Joined</td>
              <td>Role</td>

              <td>Status</td>
              <td>Action</td>
            </tr>
          </thead>
          <tbody>
            {data.map((user) => (
              <tr key={user._id}>
                <td>
                  <div className="flex flex-row gap-3 rounded-50">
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
                <td>{user.role}</td>

                <td>{user.active ? "Active" : "non Active"}</td>
                <td className="flex items-center justify-center pt-7">
                  <div className="flex gap-5">
                    <Button className="bg-primary-admin">
                      {user.active ? "deactivate" : "Activate"}
                    </Button>

                    <Button variant="destructive">Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} setPage={setPage} />
    </section>
  );
};

export default UserTable;
