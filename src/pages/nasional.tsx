 import { useEffect, useState } from 'react';
import Header from '../components/header';
import NewsCard from '../components/newsCard';
import type { NewsCardProps } from '../components/newsCard';
import Sidebar from '../components/sidebar';
import Footer from '../components/footer';
import LoadingSkeleton from '../components/loading';
import SearchBar from '../components/searchBar';
import { fetchNews } from '../utils/api';

const Nasional = () => {
  const [news, setNews] = useState<NewsCardProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      try {
        const data = await fetchNews('nasional'); // pastikan API mendukung kategori ini
        const posts = Array.isArray(data?.posts) ? data.posts : [];
        setNews(posts);
      } catch (error) {
        console.error('Gagal memuat berita nasional:', error);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Header />

      <main className="flex flex-col lg:flex-row px-4 py-6 gap-6">
        <div className="w-full lg:w-3/4">
          <h1 className="text-2xl font-bold mb-4">Berita Nasional</h1>
          <SearchBar onSearch={(query) => console.log('Search:', query)} />
          {loading ? (
            <LoadingSkeleton />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4">
              {news.map((item, index) => (
                <NewsCard key={index} {...item} />
              ))}
            </div>
          )}
        </div>

        <div className="w-full lg:w-1/4">
          <Sidebar popularNews={news.slice(0, 5)} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Nasional;