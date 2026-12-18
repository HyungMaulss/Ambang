// Seperti app/(site)/template.tsx: animasi morph saat masuk halaman tryout dari menu lain.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
