import Link from "next/link";

// Labs index at /labs: uses Next.js Link so each lab opens without a full page reload.
export default function Labs() {
  return (
    <div id="wd-labs">
      <h2>Minghua Lei</h2>
      <p>CS 5610 Web Dev</p>

      <ul>
        <li>
          <Link href="/labs/lab1" id="wd-lab1-link">
            Lab 1: HTML Examples
          </Link>
        </li>
        <li>
          <Link href="/labs/lab2" id="wd-lab2-link">
            Lab 2: CSS Basics
          </Link>
        </li>
        <li>
          <Link href="/labs/lab3" id="wd-lab3-link">
            Lab 3: JavaScript Fundamentals
          </Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4: More JavaScript
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5" id="wd-lab5-link">
            Lab 5: Express REST APIs
          </Link>
        </li>
        <li>
          <Link href="/labs/lab6" id="wd-lab6-link">
            Lab 6: MongoDB and Mongoose
          </Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
      {/* Public repository with the source for this deployment */}
      <a
        href="https://github.com/Fixlei/kambaz-next-js"
        id="wd-github"
        target="_blank"
        rel="noreferrer"
      >
        GitHub repository
      </a>

      <br />
      <a
        href="https://github.com/Fixlei/webdev-server"
        id="wd-github-server"
        target="_blank"
        rel="noreferrer"
      >
        Node server repository
      </a>
      <br />
      <a
        href="https://webdev-server-mongodb.onrender.com"
        id="wd-render"
        target="_blank"
        rel="noreferrer"
      >
        Render server
      </a>
    </div>
  );
}
