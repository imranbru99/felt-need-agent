"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#faf6f7", color: "#1c1917", padding: "2rem" }}>
        <h1>Felt Need needs a moment</h1>
        <p>The page failed before it could render. This desk keeps two lines and does not suggest what someone should say.</p>
        {error.digest ? <p>Reference {error.digest}</p> : null}
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </body>
    </html>
  );
}
