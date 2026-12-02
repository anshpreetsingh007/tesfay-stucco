import Navbar from "@/components/Navbar";
import StuccoShowcase from "@/components/StuccoShowcase";

export default function HomePage() {
  return (
    <>
      <div className="stucco-backdrop" aria-hidden="true" />
      <main>
        <Navbar />
        <StuccoShowcase />
      </main>
    </>
  );
}
