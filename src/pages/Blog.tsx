import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BlogPostCard } from "@/components/BlogPostCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { blogPosts, getPostsByCategory, featuredPosts } from "@/data/posts";
import { blogCategories } from "@/data/categories";
import { SEO } from "@/components/SEO";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const filteredPosts = getPostsByCategory(activeCategory);
  const featuredPost = featuredPosts[0];
  const otherPosts = filteredPosts.filter(p => p.id !== featuredPost?.id);

  return (
    <div className="min-h-screen">
      <SEO 
        title="Blog"
        description="Thoughts on marketing, growth, crypto, and building Friday."
        openGraph={{
          title: "Blog | Dom Garaventa",
          description: "Thoughts on marketing, growth, crypto, and building Friday.",
          url: "https://domgaraventa.com/blog",
        }}
      />
      <Navigation />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-5xl lg:text-6xl font-sans font-semibold mb-6">
              Blog
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              Thoughts on marketing, growth, crypto, and building Friday. Usually written late at
              night with coffee and curiosity.
            </p>
          </motion.div>

          <CategoryFilter
            categories={blogCategories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {activeCategory === "all" && featuredPost && (
              <div className="mb-12">
                <BlogPostCard post={featuredPost} featured />
              </div>
            )}

            <div className="space-y-6">
              {otherPosts.map((post, index) => (
                <BlogPostCard key={post.id} post={post} index={index} />
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No posts found in this category.</p>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
