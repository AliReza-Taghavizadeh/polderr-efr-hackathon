import { PartnershipRequestForm } from "@/components/forms/partnership-request-form";

export const metadata = { title: "Post a partnership request" };

export default function NewPartnershipPage() {
  return (
    <div className="max-w-2xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Post a partnership request
        </h1>
        <p className="mt-2 text-muted-foreground">
          Share what your organization needs. Your request appears in the
          partnership hub for the whole ecosystem to see.
        </p>
      </header>

      <PartnershipRequestForm />
    </div>
  );
}
