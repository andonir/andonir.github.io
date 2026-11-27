export default function Footer({ displayName, t, isEu }) {
  return (
    <footer className="border-t border-zinc-200/80 bg-white py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-zinc-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {displayName}
        </p>
        <p>{t.footer?.note || (isEu ? 'Euskaraz eta gaztelaniaz' : 'En castellano y euskera')}</p>
      </div>
    </footer>
  );
}