import { useEffect, useState } from 'react';
import Header from '../components/header';
import NewsCard from '../components/newsCard';
import type { NewsCardProps } from '../components/newsCard';
import CategoryNav from '../components/categoryNav';
import Sidebar from '../components/sidebar';
import Footer from '../components/footer';
import LoadingSkeleton from '../components/loading';
import SearchBar from '../components/searchBar';
import { fetchNews } from '../utils/api';

const Home = () => {
  const [news, setNews] = useState<NewsCardProps[]>([]);
  const [filteredNews, setFilteredNews] = useState<NewsCardProps[]>([]);
  const [popularNews, setPopularNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('nasional');

  // Tambahkan variabel headlineNews yang berisi berita utama (berita pertama)
  const headlineNews = filteredNews.length > 0 ? filteredNews[0] : null;

  const handleSearch = (query: string) => {
    if (!query) {
      setFilteredNews(news);
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = news.filter(item =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery)
      );
      setFilteredNews(filtered);
    }
  };

  useEffect(() => {
    setFilteredNews(news);
  }, [news]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await fetchNews(category);
      const posts = data && Array.isArray(data.posts) ? data.posts : [];
      const mappedNews = posts.map((post: any) => ({
        title: post.title,
        thumbnail: post.thumbnail,
        description: post.description,
        date: post.pubDate,
        link: post.link,
      }));
      setNews(mappedNews);
      setFilteredNews(mappedNews);

      const popData = await fetchNews('nasional');
      const popPosts = popData && Array.isArray(popData.posts) ? popData.posts : [];
      const mappedPopular = popPosts.slice(0, 3).map((post: any) => ({
        title: post.title,
        thumbnail: post.thumbnail,
        description: post.description,
        date: post.pubDate,
        link: post.link,
      }));
      setPopularNews(mappedPopular);
    } catch (err) {
      console.error('Gagal ambil data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [category]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 flex flex-col">
      {/* Header */}
      <Header />

      {/* Konten Utama */}
      <main className="w-full py-6 px-4 grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
      {/* Kolom utama */}
      <div className="space-y-8 col-span-2">      
      {/* Sidebar + SearchBar taruh di sini */}
     <div className="flex flex-row items-start lg:items-center gap-2 bg-transparent-100 p-2 rounded-lg shadow-md">
    <Sidebar popularNews={popularNews}  />
    <SearchBar onSearch={handleSearch} />
  </div>
      {/* Category Navigation */}
      <CategoryNav currentCategory={category} onCategoryChange={setCategory} />

      {/* Headline */}
    {loading ? (
      <LoadingSkeleton />
    ) : (
      <section>
        {headlineNews && (
          <NewsCard {...headlineNews} layout="sideBySide" />
        )}
      </section>
    )}
  
    {/* Berita Terpopuler */}
    <section className="col-span-3 mb-6">
      <h2 className="text-xl font-bold mb-4">Berita Terpopuler</h2>
      <div className="grid md:grid-cols-3 gap-6 w-full mt-4">
        {popularNews.slice(0, 3).map((item, index) => (
          <NewsCard key={index} {...item} />
        ))}
      </div>
    </section>

    {/* Rekomendasi */}
    <section className="col-span-3">
      <h2 className="text-xl font-bold mb-4">Rekomendasi Untuk Anda</h2>
      <div className="grid md:grid-cols-4 gap-6 w-full mt-4">
        {filteredNews.slice(0, 4).map((item, index) => (
          <NewsCard key={index} {...item} />
        ))}
      </div>
    </section>
 </div>

   
</main>

   {/* Footer */}
    <Footer />
    </div>
  );
};

export default Home;
