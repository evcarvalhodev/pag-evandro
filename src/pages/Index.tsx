import { Profile } from "@/components/sections/Profile";
import { CursorGlow } from "@/components/CursorGlow";

const Index = () => {
  return (
    <main className="relative min-h-[100svh] bg-dark-section">
      {/* Cursor light */}
      <CursorGlow />
      <Profile />
    </main>
  );
};

export default Index;
