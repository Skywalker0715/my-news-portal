interface SidebarProps {
  popularNews: any[];
}

const Sidebar = ({ popularNews }: SidebarProps) => {
  return (
      <aside className="bg-gray-90 p-1 w-1/5">
      <h2 className="text-lg font-bold mb-4">Berita Terkini</h2>
      <ul className="flex flex-col w-full">
        {popularNews.map((item, index) => (
          <li key={index} className="mb-1 w-full">
            <a href="#" className="flex items-center space-x-4 w-full">
              {/* Number removed as per user request */}
              {/* <span className="text-blue-500 min-w-[20px]">{index + 1}.</span> */}
              {/* Image and text removed as per user request */}
              {/* <div className="flex-1">
                <p className="text-gray-600 text-sm truncate">{item.title}</p>
                <small className="text-gray-500">{item.date}</small>
              </div> */}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;