import type { ErrorPageProps } from "@void/react";

export default function NotFoundPage({ error }: ErrorPageProps) {
  return (
    <main style={{ margin: "0 auto", maxWidth: 640, padding: "4rem 1.5rem" }}>
      <h1>404 Not Found</h1>
      <p>{error.message}</p>
      <p>
        <a href="/">Back to home</a>
      </p>
    </main>
  );
}
