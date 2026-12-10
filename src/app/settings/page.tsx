import { KeyRound } from "lucide-react";
import { ComingSoon } from "@/components/shell/coming-soon";
import { PageHeader } from "@/components/shell/page-header";

export default function SettingsPage() {
  return (
    <>
      <PageHeader breadcrumb={["Workspace", "Settings"]} title="Settings" subtitle="Preferences, API keys and integrations." />
      <ComingSoon icon={KeyRound} title="Bring your own key">
        Settings for your own model API key, the agent panel and the MCP server will live here. Everything stays in your
        browser.
      </ComingSoon>
    </>
  );
}
