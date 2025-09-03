import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useMutation, useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { ArticleFormData, Category } from '../app/types';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';


const formSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  categoryId: z.string().min(1, 'Category is required'),
});

interface ArticleFormProps {
  initialData?: ArticleFormData;
  articleId?: string;
}

const ArticleForm: React.FC<ArticleFormProps> = ({ initialData, articleId }) => {
  const router = useRouter();
  const form = useForm<ArticleFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || { title: '', content: '', categoryId: '' },
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => (await api.get('/categories')).data.data,
  });

  const mutation = useMutation({
    mutationFn: (data: ArticleFormData) => 
      articleId ? api.put(`/articles/${articleId}`, data) : api.post('/articles', data),
    onSuccess: () => {
      toast.success(articleId ? 'Article updated' : 'Article created');
      router.push('/admin/articles');
    },
    onError: () => toast.error('Error saving article'),
  });

  const onSubmit = (data: ArticleFormData) => {
    mutation.mutate(data);
  };

  // Preview (fetch API untuk preview? Asumsi endpoint /articles/preview, jika tidak, tampilkan local preview)
  const [preview, setPreview] = useState<string>('');
  const handlePreview = async () => {
    try {
      const res = await api.post('/articles/preview', form.getValues());
      setPreview(res.data.preview);
    } catch {
      setPreview(form.getValues().content); // Fallback local
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField control={form.control} name="title" render={({ field }) => (
          <FormItem>
            <FormLabel>Title</FormLabel>
            <FormControl><Input {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="content" render={({ field }) => (
          <FormItem>
            <FormLabel>Content</FormLabel>
            <FormControl><Textarea {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="categoryId" render={({ field }) => (
          <FormItem>
            <FormLabel>Category</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl><SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger></FormControl>
              <SelectContent>
                {categories?.map(cat => <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <Button type="button" onClick={handlePreview}>Preview</Button>
        {preview && <div className="border p-4 mt-4">{preview}</div>}
        <Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? 'Saving...' : 'Submit'}</Button>
      </form>
    </Form>
  );
};

export default ArticleForm;