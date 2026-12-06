interface TagProps {
  children: string;
}

export function Tag({ children }: TagProps) {
  return (
    <span className="max-w-full break-words px-3 py-1 rounded-full bg-surface-accent text-on-surface-accent font-label text-label-md leading-snug">
      {children}
    </span>
  );
}
