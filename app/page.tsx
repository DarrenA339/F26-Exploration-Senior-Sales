import Header from "@/components/header";
import CustomerSupport from "@/components/customersupport";

export default function SupportPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#c9a7ae]">
      <Header />
      <main className="flex-1">
        <CustomerSupport />
      </main>
    </div>
  );
}
