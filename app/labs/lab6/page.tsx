import Link from "next/link";
import "@/app/labs/lab2/tailwind/utilities.css";
import Connection from "./Connection";
import Todos from "./Todos";

export default function Lab6() {
  return (
    <div id="wd-lab6">
      <h2>Lab 6</h2>
      <Connection />
      <hr className="my-4" />
      <Todos />
      <hr className="my-4" />
      <h3>Users</h3>
      <p>
        The Users exercises (find all, filter by role, search by name, create,
        update, delete) are on the Kambaz Users screen:{" "}
        <Link href="/account/useers" id="wd-lab6-users-link">
          Account/Users
        </Link>{" "}
        (sign in as ADMIN).
      </p>
    </div>
  );
}
