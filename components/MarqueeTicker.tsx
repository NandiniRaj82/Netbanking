export default function MarqueeTicker() {
  const items = [
    "N7",
    "Say 👋 to the new way of banking",
    "CB7",
    "Say 👋 to the new way of banking",
    "N7",
    "Say 👋 to the new way of banking",
    "CB7",
    "Say 👋 to the new way of banking",
    "N7",
    "Say 👋 to the new way of banking",
    "CB7",
    "Say 👋 to the new way of banking",
  ];

  return (
    <div className="w-full bg-n7-yellow overflow-hidden py-3 border-y border-yellow-400/30">
      <div className="flex gap-0 w-max animate-marquee">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-4 text-n7-black font-chivo font-medium text-sm uppercase whitespace-nowrap px-6"
          >
            {item}
            {i % 2 === 0 && (
              <span className="text-n7-black/40 text-lg">✦</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
