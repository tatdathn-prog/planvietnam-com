import { Header } from "@/components/layout/Header";
import { ChatWidget } from "@/components/ai/ChatWidget";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <ChatWidget />
    </>
  );
}
