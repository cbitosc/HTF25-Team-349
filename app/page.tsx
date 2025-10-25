import CustomerNavbar from "@/components/customer/navbar";

export default function CustomerHome() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <CustomerNavbar />
      <main className="flex flex-1 items-center justify-center p-4">
        <div className="text-center">
          <h1
            className="heading-1"
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "var(--font-size-5xl)",
              fontWeight: "var(--font-weight-medium)",
              color: "var(--foreground)",
              letterSpacing: "var(--letter-spacing-wider)"
            }}
          >
            Customer Portal
          </h1>
          <p
            className="mt-4"
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "var(--font-size-lg)",
              fontWeight: "var(--font-weight-medium)",
              color: "#059669",
              letterSpacing: "var(--letter-spacing-wider)",
              textTransform: "uppercase"
            }}
          >
            Browse & Purchase
          </p>
        </div>
      </main>
    </div>
  );
}
         
