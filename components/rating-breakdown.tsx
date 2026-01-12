interface RatingData {
  stars: number;
  count: number;
  percentage: number;
}

interface RatingBreakdownProps {
  data: RatingData[];
}

export function RatingBreakdown({ data }: RatingBreakdownProps) {
  const maxCount = Math.max(...data.map((d) => d.count));

  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.stars} className="flex items-center gap-3">
          <div className="flex items-center gap-1 min-w-12">
            <span className="text-sm font-bold text-[#45250C]">
              {item.stars}
            </span>
            <span className="text-sm text-[#d4af71]">★</span>
          </div>
          <div className="flex-1 h-2 bg-[#f7f1e9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#45250C] rounded-full"
              style={{
                width: `${(item.count / maxCount) * 100}%`,
              }}
            />
          </div>
          <div className="text-sm text-[#a56800] min-w-12 text-right">
            {item.count.toLocaleString()}K
          </div>
        </div>
      ))}
    </div>
  );
}
