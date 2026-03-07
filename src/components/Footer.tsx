export default function Footer() {
  return (
    <footer
      className="
        border-t border-zinc-200 bg-white
        py-4 text-sm text-zinc-600
        dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400
      "
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center px-4">
        <p className="space-x-2">
          <span>&copy; {new Date().getFullYear()} Hyeonju Hwang</span>
          <span>|</span>
          <span>All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
}
