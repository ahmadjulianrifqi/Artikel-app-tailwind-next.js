import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { Article } from '../app/types';
import ArticleCard from './ArticleCard';
import { dummyArticles } from '@/lib/dummyData';

interface OtherArticlesProps {
  categoryId: string;
  currentArticleId: string;
}

const OtherArticles: React.FC<OtherArticlesProps> = ({ categoryId, currentArticleId }) => {
  const { data: articles, isLoading } = useQuery<Article[]>({
    queryKey: ['other-articles', categoryId],
    queryFn: async () => {
      try {
        const res = await api.get(`/articles?categoryId=${categoryId}&limit=3`);
        return res.data.data;
      } catch {
        // Fallback to dummy, filter client-side
        return dummyArticles.filter(a => a.categoryId === categoryId && a.id !== currentArticleId).slice(0, 3);
      }
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (!articles?.length) return <p>No other articles</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {articles.map(article => <ArticleCard key={article.id} article={article} />)}
    </div>
  );
};

export default OtherArticles;