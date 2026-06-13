import { getValidationApplications } from "@/lib/data/applications";
import { requireRole } from "@/lib/auth";
import { ValidationQueue } from "@/components/dashboard/validation-queue";

export const metadata = { title: "Validation queue" };

export default async function AdminValidationPage() {
  await requireRole(["admin"]);
  const applications = await getValidationApplications();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Validation queue
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Move applications through the lifecycle: Submitted → Under review →
          Approved or Rejected. Approval grants a directory listing, profile
          page, website generation, and partnership access. This is a trust
          check, not a ranking.
        </p>
      </header>

      <ValidationQueue initial={applications} />
    </div>
  );
}
