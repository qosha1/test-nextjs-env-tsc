// TS error: assigning number to string
const count: string = 42;

// References a non-existent env var at build time
const apiUrl: string = process.env.NONEXISTENT_API_URL || "http://fallback.local";

// Another TS error: wrong argument type
function greet(name: string): string {
  return `Hello, ${name}!`;
}
const greeting: string = greet(123 as any);

export default function Home() {
  return (
    <div>
      <h1>Hello World</h1>
      <p>Count: {count}</p>
      <p>API: {apiUrl}</p>
      <p>{greeting}</p>
    </div>
  );
}
