import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { blogPosts } from '../data/mockData';
import { ArrowLeft, Clock, Calendar, User, Share2, Link as LinkIcon, Heart } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Facebook = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const BlogDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-navy-50">
        <h2 className="text-2xl font-bold text-navy-800 mb-2">Article Not Found</h2>
        <button onClick={() => navigate('/blog')} className="bg-primary-600 hover:bg-primary-500 text-white font-bold px-6 py-2 rounded-xl">
          Back to Stories
        </button>
      </div>
    );
  }

  // Find related articles
  const related = blogPosts.filter(p => p.slug !== post.slug);

  const handleShare = (platform) => {
    showToast(`Sharing article link via ${platform}!`, "success");
  };

  return (
    <div className="min-h-screen bg-navy-50 pb-20 text-left">
      
      {/* Hero Banner */}
      <section className="relative h-[45vh] flex items-end justify-start bg-navy-950 px-6 pb-12">
        <div className="absolute inset-0 z-0">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/20" />
        </div>

        <div className="max-w-4xl mx-auto w-full relative z-10 text-white flex flex-col items-start">
          <button
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-xl text-xs font-semibold hover:bg-white/20 transition-all border border-white/10 mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Stories</span>
          </button>

          <span className="bg-primary-500/80 backdrop-blur-md border border-primary-400 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            {post.category}
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-navy-200 font-semibold">
            <span className="flex items-center gap-1"><User className="w-4 h-4 text-primary-400" /> {post.author}</span>
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-primary-400" /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-primary-400" /> {post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Post paragraphs */}
        <article className="lg:col-span-8 bg-white border border-navy-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          {post.content.map((p, index) => (
            <p key={index} className="text-sm sm:text-base text-navy-600 leading-relaxed font-normal">
              {p}
            </p>
          ))}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-6 border-t border-navy-50 mt-6">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs font-bold bg-navy-50 text-navy-500 border border-navy-100 px-3 py-1 rounded-lg">
                #{tag}
              </span>
            ))}
          </div>
        </article>

        {/* Right Column: Share handles & Related list */}
        <div className="lg:col-span-4 flex flex-col gap-8 self-start">
          
          {/* Share */}
          <div className="bg-white border border-navy-100 p-6 rounded-3xl shadow-sm text-left">
            <h3 className="font-bold text-sm uppercase tracking-wider text-navy-800 mb-4 flex items-center gap-1.5">
              <Share2 className="w-4.5 h-4.5 text-primary-500" />
              <span>Share Article</span>
            </h3>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => handleShare("Twitter")}
                className="w-full flex items-center gap-2.5 py-2 px-3 border border-navy-100 hover:bg-navy-50 rounded-xl text-xs font-semibold text-navy-700 transition-all text-left"
              >
                <Twitter className="w-4 h-4 text-sky-500" />
                <span>Share on Twitter</span>
              </button>
              <button
                onClick={() => handleShare("Facebook")}
                className="w-full flex items-center gap-2.5 py-2 px-3 border border-navy-100 hover:bg-navy-50 rounded-xl text-xs font-semibold text-navy-700 transition-all text-left"
              >
                <Facebook className="w-4 h-4 text-blue-600" />
                <span>Share on Facebook</span>
              </button>
              <button
                onClick={() => handleShare("Link copy")}
                className="w-full flex items-center gap-2.5 py-2 px-3 border border-navy-100 hover:bg-navy-50 rounded-xl text-xs font-semibold text-navy-700 transition-all text-left"
              >
                <LinkIcon className="w-4 h-4 text-navy-500" />
                <span>Copy Article Link</span>
              </button>
            </div>
          </div>

          {/* Related Articles */}
          <div className="bg-white border border-navy-100 p-6 rounded-3xl shadow-sm text-left">
            <h3 className="font-bold text-sm uppercase tracking-wider text-navy-800 mb-5">Related Logs</h3>
            <div className="flex flex-col gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="flex gap-3 group border-b border-navy-50 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <img src={rel.image} alt={rel.title} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs text-navy-800 group-hover:text-primary-655 line-clamp-2 leading-snug">
                      {rel.title}
                    </h4>
                    <span className="text-[10px] text-navy-400 mt-1 block">{rel.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default BlogDetails;
