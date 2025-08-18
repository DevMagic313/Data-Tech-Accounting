
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Calendar, User, ArrowRight, TrendingUp, DollarSign, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Blog = () => {
  const blogPosts = [
    {
      title: "5 Essential Tax Tips for Small Businesses in 2024",
      excerpt: "Navigate the complex world of small business taxation with these essential tips that could save you thousands.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      category: "Tax Planning",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      readTime: "5 min read"
    },
    {
      title: "How Data Analytics is Revolutionizing Financial Planning",
      excerpt: "Discover how modern data analytics tools are transforming the way businesses approach financial planning and decision-making.",
      author: "Michael Chen",
      date: "March 12, 2024",
      category: "Data Analytics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      readTime: "7 min read"
    },
    {
      title: "Bookkeeping Best Practices for Growing Businesses",
      excerpt: "Essential bookkeeping practices that will help your growing business maintain accurate financial records and stay compliant.",
      author: "Jennifer Williams",
      date: "March 8, 2024",
      category: "Bookkeeping",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      readTime: "6 min read"
    },
    {
      title: "Understanding Cash Flow Management for Success",
      excerpt: "Learn the fundamentals of cash flow management and how to optimize your business's financial health.",
      author: "David Martinez",
      date: "March 5, 2024",
      category: "Financial Management",
      image: "https://images.unsplash.com/photo-1579170053380-58828d634a30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      readTime: "8 min read"
    },
    {
      title: "The Future of Accounting: Automation and AI",
      excerpt: "Explore how automation and artificial intelligence are reshaping the accounting industry and what it means for businesses.",
      author: "Lisa Thompson",
      date: "March 1, 2024",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      readTime: "10 min read"
    },
    {
      title: "Quarterly Financial Review: What You Need to Know",
      excerpt: "A comprehensive guide to conducting effective quarterly financial reviews to keep your business on track.",
      author: "Robert Kim",
      date: "February 28, 2024",
      category: "Financial Planning",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      readTime: "9 min read"
    }
  ];

  const categories = [
    { name: "Tax Planning", icon: FileText, count: 12 },
    { name: "Data Analytics", icon: TrendingUp, count: 8 },
    { name: "Bookkeeping", icon: DollarSign, count: 15 },
    { name: "Financial Management", icon: DollarSign, count: 10 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-fuchsia-100 via-violet-100 to-cyan-100 animate-gradient-x">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 animate-fade-in-up">
                Our <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-500 to-cyan-500">Blog</span>
              </h1>
              <p className="text-xl text-slate-700 mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                Stay updated with the latest insights, tips, and trends in accounting, 
                finance, and business management from our team of experts.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Browse by Category</h2>
              <p className="text-lg text-slate-600">Find articles that match your interests</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {categories.map((category, index) => (
                <div key={index} className="bg-slate-50 p-6 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer">
                  <category.icon className="w-8 h-8 text-cyan-500 mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-1">{category.name}</h3>
                  <p className="text-sm text-slate-600">{category.count} articles</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Latest Articles</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Expert insights and practical advice to help you make informed financial decisions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {blogPosts.map((post, index) => (
                <article key={index} className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up" style={{animationDelay: `${index * 100}ms`}}>
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                      <span className="bg-cyan-100 text-cyan-700 px-2 py-1 rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-slate-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    
                    <Button variant="ghost" className="w-full mt-4 text-cyan-600 hover:text-cyan-700 hover:bg-cyan-50">
                      Read More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3">
                Load More Articles
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
              <p className="text-xl text-slate-200 mb-8">
                Subscribe to our newsletter and never miss an important financial insight
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Blog;
