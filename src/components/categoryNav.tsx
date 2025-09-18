import React from 'react';

interface CategoryNavProps {
  currentCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ currentCategory, onCategoryChange }) => {
  const categories = [ 'nasional','internasional','ekonomi', 'olahraga', 'teknologi', 'hiburan'];

  const handleCategoryChange = (category: string) => {
    onCategoryChange(category);
  };

  return (
    <nav className="bg-white p-2 shadow-md mb-2 overflow-x-auto w-full max-w-full">
      <ul className="flex justify-center space-x-2 whitespace-nowrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-3 py-1 rounded whitespace-nowrap ${
              currentCategory === category ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-blue-100'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </ul>
    </nav>
  );
};

export default CategoryNav;
