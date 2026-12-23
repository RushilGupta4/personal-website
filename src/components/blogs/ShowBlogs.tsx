import BlogPreview from '@/components/blogs/BlogPreview';

const ShowBlogs = ({ blogsMetaData }: { blogsMetaData: any }) => (
  <div className="flex flex-col gap-5">
    {blogsMetaData.map((blog: any) => (
      <BlogPreview key={blog.title} data={blog} />
    ))}
  </div>
);

export default ShowBlogs;
