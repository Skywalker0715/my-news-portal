export interface NewsCardProps {
  title: string;
  thumbnail: string;
  description: string;
  date: string;
  link?: string;
  number?: number; // For numbered cards
  layout?: 'default' | 'sideBySide'; // For layout variants
}

const NewsCard = ({ title, thumbnail, description, date, link, number, layout = 'default' }: NewsCardProps) => {
if (layout === 'sideBySide') {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden mb-6 cursor-pointer hover:shadow-lg transition-shadow duration-300 max-w-full mx-auto flex flex-row flex-wrap">
      {/* Teks kiri */}
      <div className="w-2/3 sm:w-3/4 md:w-1/2 p-4 flex flex-col justify-center">
        <h3 className="text-xl md:text-3xl font-bold mb-2 hover:text-blue-600 leading-snug">
          {title}
        </h3>
        <p className="text-gray-900 text-sm md:text-base mb-4 leading-relaxed">
          {description}
        </p>
        <div className="text-gray-600 text-xs md:text-sm mb-4">
          {new Date(date).toLocaleString()}
        </div>
        {link && (
          <a
            href={link}
            className="text-blue-700 hover:underline font-semibold"
          >
            Baca Selengkapnya &rarr;
          </a>
        )}
      </div>

      {/* Gambar kanan */}
      <div className="w-1/3 sm:w-1/4 md:w-1/2">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden mb-6 cursor-pointer hover:shadow-lg transition-shadow duration-300 w-full">
      <div className="relative">
        <img src={thumbnail} alt={title} className="w-full h-48 object-cover rounded-t-lg" />
        {number !== undefined && (
          <div className="absolute top-2 left-2 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg select-none shadow-lg">
            {number}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 hover:text-blue-600 leading-snug">{title}</h3>
        <p className="text-gray-700 text-sm mb-3 line-clamp-3 leading-relaxed">{description}</p>
        <div className="text-gray-500 text-xs">{new Date(date).toLocaleString()}</div>
        {link && <a href={link} className="text-blue-600 hover:underline mt-2 inline-block font-medium">Baca Selengkapnya &rarr;</a>}
      </div>
    </div>
  );
};

export default NewsCard;
