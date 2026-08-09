import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogPosts } from '../data/mockData';
import { Search, ArrowRight, BookOpen, Clock } from 'lucide-react';

const Blog = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "Travel Tips", "Destinations", "Guides"];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || 
                          post.summary.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-navy-50 py-12 px-6 text-left">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 text-left">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-2">Travel Stories</h1>
          <p className="text-sm text-navy-500">Guides, tips, and hidden gems documented by our global tour authors.</p>
        </div>

        {/* Search & Category toolbar */}
        <div className="bg-white border border-navy-100 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          <div className="relative w-full md:max-w-md flex items-center bg-navy-50 border border-navy-100 rounded-xl px-3.5 py-2 text-navy-700">
            <Search className="w-4 h-4 text-navy-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search travel logs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent border-0 ring-0 outline-none text-sm w-full font-semibold text-navy-800 placeholder-navy-300"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto shrink-0 pb-1.5 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all capitalize whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'border-primary-500 bg-primary-50 text-primary-750'
                    : 'border-navy-100 text-navy-600 hover:bg-navy-50'
                }`}
              >
                {cat === 'all' ? 'All Stories' : cat}
              </button>
            ))}
          </div>

        </div>

        {/* Featured Article */}
        {filteredPosts.length > 0 && selectedCategory === 'all' && !search && (
          <div
            onClick={() => navigate(`/blog/${blogPosts[0].slug}`)}
            className="bg-white border border-navy-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12"
          >
            <div className="lg:col-span-7 h-80 lg:h-full overflow-hidden">
              <img src={blogPosts[0].image} alt={blogPosts[0].title} className="w-full h-full object-cover" />
            </div>
            
            <div className="lg:col-span-5 p-8 flex flex-col justify-between text-left">
              <div>
                <span className="bg-primary-50 border border-primary-100 text-primary-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">
                  Featured Article
                </span>
                
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-950 leading-tight mb-4">
                  {blogPosts[0].title}
                </h2>
                
                <p className="text-sm text-navy-500 leading-relaxed mb-6">
                  {blogPosts[0].summary}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-navy-50 pt-4 text-xs">
                <span className="font-bold text-navy-850">{blogPosts[0].author}</span>
                <span className="flex items-center gap-1 text-primary-600 font-bold">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Articles list grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 text-navy-400 font-semibold">No stories found matching your criteria.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                onClick={() => navigate(`/blog/${post.slug}`)}
                className="bg-white border border-navy-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" />
                  <span className="absolute top-4 left-4 bg-white/90 text-navy-800 text-[9px] font-bold px-3 py-1 rounded-full shadow backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-[10px] text-navy-400 mb-2 font-semibold">
                      <span>{post.date}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" /> {post.readTime}</span>
                    </div>
                    <h3 className="font-bold text-base text-navy-900 group-hover:text-primary-600 transition-colors leading-snug mb-3">
                      {post.title}
                    </h3>
                    <p className="text-xs text-navy-550 leading-relaxed line-clamp-2 mb-4">{post.summary}</p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Blog;
