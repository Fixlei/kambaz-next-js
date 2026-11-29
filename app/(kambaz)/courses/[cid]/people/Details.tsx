"use client";
import { useEffect, useState } from "react";
import { FaCheck, FaPencilAlt, FaUserCircle } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import type { User } from "../../../account/AccountContext";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);
  const [user, setUser] = useState<Partial<User>>({});
  useEffect(() => {
    if (uid) client.findUserById(uid).then(setUser);
  }, [uid]);
  const startEditing = () => {
    setName(`${user.firstName ?? ""} ${user.lastName ?? ""}`.trim());
    setEditing(true);
  };

  const saveUser = async () => {
    if (!uid) return;
    const [firstName, ...rest] = name.trim().split(" ");
    const updatedUser = {
      ...user,
      _id: uid,
      firstName,
      lastName: rest.join(" "),
    };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const deleteUser = async (uid: string) => {
    await client.deleteUser(uid);
    onClose();
  };

  if (!uid) return null;
  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm overflow-y-auto bg-white p-4 shadow">
      <button
        type="button"
        onClick={onClose}
        className="wd-close-details absolute end-2 top-2 cursor-pointer border-0 bg-transparent"
      >
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="me-2 inline text-4xl text-neutral-500" />
      </div>
      <hr />
      <div className="text-lg text-red-700">
        {!editing && (
          <FaPencilAlt
            onClick={startEditing}
            className="wd-edit float-end mt-1 cursor-pointer"
          />
        )}
        {editing && (
          <FaCheck
            onClick={saveUser}
            className="wd-save float-end mt-1 cursor-pointer"
          />
        )}
        {!editing && (
          <div className="wd-name cursor-pointer" onClick={startEditing}>
            {user.firstName} {user.lastName}
          </div>
        )}
        {editing && (
          <input
            className="wd-edit-name w-3/4 rounded border border-neutral-300 px-2 py-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveUser();
            }}
          />
        )}
      </div>
      <b>Roles:</b>{" "}
      {editing ? (
        <select
          className="wd-edit-role rounded border border-neutral-300 px-2 py-1"
          value={user.role ?? ""}
          onChange={(e) => setUser({ ...user, role: e.target.value })}
        >
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      ) : (
        <span className="wd-roles">{user.role}</span>
      )}
      <br />
      <b>Email:</b>{" "}
      {editing ? (
        <input
          type="email"
          className="wd-edit-email rounded border border-neutral-300 px-2 py-1"
          value={user.email ?? ""}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
      ) : (
        <span className="wd-email">{user.email}</span>
      )}
      <br />
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Section:</b> <span className="wd-section">{user.section}</span>
      <br />
      <b>Total Activity:</b>{" "}
      <span className="wd-total-activity">{user.totalActivity}</span>
      <hr className="my-2" />
      <button
        type="button"
        onClick={() => deleteUser(uid)}
        className="wd-delete float-end cursor-pointer rounded border-0 bg-red-600 px-3 py-1 text-sm text-white"
      >
        Delete
      </button>
      <button
        type="button"
        onClick={onClose}
        className="wd-cancel float-end me-2 cursor-pointer rounded border-0 bg-neutral-200 px-3 py-1 text-sm"
      >
        Cancel
      </button>
    </div>
  );
}
