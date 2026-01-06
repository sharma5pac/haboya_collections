import { motion } from 'framer-motion'

export default function BlogPage() {
  const posts = [
    {
      title: 'Summer Styling: 5 Ways to Wear Our New Crochet Collection',
      excerpt: 'Discover versatile styling ideas for warm weather crochet.',
      date: '2024-12-15',
      category: 'Styling',
    },
    {
      title: 'Meet the Makers: Stories Behind Our Artisans',
      excerpt: 'Get to know the talented women and men crafting Haboya pieces.',
      date: '2024-12-10',
      category: 'Behind the Scenes',
    },
    {
      title: 'The History of Crochet in Black Culture',
      excerpt: 'Exploring the rich heritage and contemporary relevance of crochet art.',
      date: '2024-12-05',
      category: 'Culture',
    },
  ]

  return (
    <div className="min-h-screen py-12">
      <div className="container-max">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold mb-12"
        >
          Editorial Blog
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 flex flex-col"
            >
              <span className="inline-block w-fit px-3 py-1 bg-primary-100 text-primary-700 text-xs font-semibold rounded-full mb-4">
                {post.category}
              </span>
              <h2 className="text-xl font-display font-bold mb-2">{post.title}</h2>
              <p className="text-neutral-600 mb-4 flex-1">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                <span className="text-sm text-neutral-500">{post.date}</span>
                <a href="#" className="text-primary-600 font-semibold hover:text-primary-700">
                  Read More →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}
