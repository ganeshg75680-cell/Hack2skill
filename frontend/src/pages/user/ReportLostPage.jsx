import AppShell from '../../components/layout/AppShell';
import ItemReportForm from '../../components/common/ItemReportForm';

export default function ReportLostPage() {
  return (
    <AppShell
      title="Report a Lost Item"
      subtitle="Provide public item traits, map coordinates, photographs, and private verification clues."
    >
      <div className="max-w-4xl">
        <ItemReportForm reportType="lost" />
      </div>
    </AppShell>
  );
}
