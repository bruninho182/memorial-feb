interface PhotoCardProps {
  image: string;
  title: string;
  onClick: () => void;
}

export default function PhotoCard({ image, title, onClick }: PhotoCardProps) {
  return (
    <div className="card-museu overflow-hidden cursor-pointer group" onClick={onClick}>
      <div className="h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
      </div>
      <div className="p-3">
        <p className="text-sm font-medium text-feb-700 truncate">{title}</p>
      </div>
    </div>
  );
}