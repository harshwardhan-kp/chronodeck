import { KanbanSquare } from "lucide-react";
import { ComingSoon } from "@/components/shell/coming-soon";
import { PageHeader } from "@/components/shell/page-header";

export default function BoardPage() {
  return (
    <>
      <PageHeader breadcrumb={["Workspace", "Board"]} title="Board" subtitle="Your tasks as cards, by status." />
      <ComingSoon icon={KanbanSquare} title="The Kanban board is on its way">
        Cards, columns and drag-and-drop will land here, sharing events and tasks with the calendar.
      </ComingSoon>
    </>
  );
}
