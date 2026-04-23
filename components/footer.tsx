export default function Footer() {
  return (
    <footer className="mt-24 pt-8 border-t border-[var(--border)] text-center text-xs text-slate-500">
      <p>
        MVP inspirado em{" "}
        <a
          href="https://github.com/AJaySi/ALwrity"
          target="_blank"
          rel="noreferrer"
          className="text-slate-400 hover:text-indigo-400"
        >
          ALwrity
        </a>
        . Feito com Next.js, Tailwind e Inter.
      </p>
    </footer>
  );
}
