import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Article } from '../app/types';
import Link from 'next/link';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{article.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{article.categoryName}</p>
        <Link href={`/articles/${article.id}`}>Read more</Link>
      </CardContent>
    </Card>
  );
};

export default ArticleCard;