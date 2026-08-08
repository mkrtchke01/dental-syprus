import { RootShell, metadataFor } from "@/components/RootShell";

export const metadata = metadataFor("ru");

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ru">{children}</RootShell>;
}
