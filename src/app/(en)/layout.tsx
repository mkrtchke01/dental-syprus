import { RootShell, metadataFor } from "@/components/RootShell";

export const metadata = metadataFor("en");

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
