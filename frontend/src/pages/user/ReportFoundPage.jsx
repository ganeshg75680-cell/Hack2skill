import AppShell from '../../components/layout/AppShell';
import ItemReportForm from '../../components/common/ItemReportForm';

export default function ReportFoundPage() {
  return (
    <AppShell
      title="Report a Found Item"
      subtitle="Log a found item safely so our AI agents can match and verify the rightful owner."
    >
      <div className="max-w-4xl">
        <ItemReportForm reportType="found" />
      </div>
    </AppShell>
  );
}
