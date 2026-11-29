"use client";

import { useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState<unknown>(null);
  const [error, setError] = useState("");

  const readStatus = async () => {
    try {
      setError("");
      setStatus(await client.fetchConnectionStatus());
    } catch {
      setError("Cannot reach the Express server. Is it running on port 4000?");
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <button
        id="wd-read-connection-status"
        onClick={readStatus}
        className="rounded bg-blue-600 px-3 py-1.5 text-white"
      >
        Read connection status
      </button>
      {error && <p className="text-red-600">{error}</p>}
      {status != null && <pre>{JSON.stringify(status, null, 2)}</pre>}
    </div>
  );
}
