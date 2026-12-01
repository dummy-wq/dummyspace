import Parser from 'rss-parser';

export default async function RecentPosts() {
  const parser = new Parser();
  const feed = await parser.parseURL('https://dummymanwrites.substack.com/feed');
  const recentPosts = feed.items.slice(0, 3);

  return (
    <details>
      <summary className="text-xl p-4 text-amber-100 font-extrabold bg-red-700 cursor-pointer list-none hover:underline">
        Things I&apos;ve written
      </summary>
      <div className="flex flex-col gap-5 mt-5">
        {recentPosts.map((post) => (
          <a
            key={post.guid}
            href={post.link}
            target="_blank"
            className="p-2 bg-amber-200 hover:bg-amber-400 transition-colors"
          >
            <h3 className="text-xl text-purple-800 text-center hover:underline">{post.title}</h3>
            <p className="text-xs text-right">
              {new Date(post.pubDate || '').toLocaleDateString()}
            </p>
          </a>
        ))}
      </div>
    </details>
  );
}