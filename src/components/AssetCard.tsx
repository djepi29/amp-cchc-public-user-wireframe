interface AssetCardProps {
  title: string;
  category: string;
  description: string;
  onClick?: () => void;
}

export default function AssetCard({ title, category, description, onClick }: AssetCardProps) {
  return (
    <div 
      className="bg-white border border-gray-300 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="mb-3">
        <span className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded">
          {category}
        </span>
      </div>
      
      <h3 className="text-lg font-semibold text-black mb-2">
        {title}
      </h3>
      
      <p className="text-sm text-gray-600 mb-4">
        {description}
      </p>
      
      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-500">View Details</span>
        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
      </div>
    </div>
  );
}
