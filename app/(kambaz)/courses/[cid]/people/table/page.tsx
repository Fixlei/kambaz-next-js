"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../client";
import PeopleTable from "../Table";
import { type User } from "../../../../account/AccountContext";

export default function PeopleTablePage() {
  const { cid } = useParams<{ cid: string }>();
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    const enrolled = await client.findUsersForCourse(cid);
    setUsers(enrolled);
  };

  useEffect(() => {
    client.findUsersForCourse(cid).then(setUsers);
  }, [cid]);

  return <PeopleTable users={users} fetchUsers={fetchUsers} />;
}
