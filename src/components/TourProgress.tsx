export default function TourProgress({ current, total }: { current: number; total: number }) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="h-1 bg-militar-800">
      <div className="h-full bg-dourado-500 transition-all duration-500" style={{ width: `${percent}%` }} />
    </div>
  );
}