import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
interface Post {
  id: string;
  title: string;
  author: string;
  date: string;
  thumbnail: string;
  content: string;
  category: string;
}

const postsData: Post[] = [
  {
    id: '1',
    title: 'Bài viết 1: Công nghệ chat gpt',
    author: 'Mạnh Óc',
    date: '2023-10-01',
    thumbnail: 'https://picsum.photos/400/200?random=1',
    content: 'Đây là nội dung bài viết 1. Nói về công nghệ và xu hướng phát triển...',
    category: 'Công nghệ',
  },
  {
    id: '2',
    title: 'Bài viết 2: Du lịch Đà Lạt',
    author: 'Trần Đình Nhân',
    date: '2023-10-02',
    thumbnail: 'https://picsum.photos/400/200?random=2',
    content: 'Đà Lạt là một điểm đến tuyệt vời cho du khách yêu thiên nhiên...',
    category: 'Du lịch',
  },
  {
    id: '3',
    title: 'Ẩm thực Việt Nam',
    author: 'Lê Văn C',
    date: '2023-10-03',
    thumbnail: 'https://picsum.photos/400/200?random=3',
    content: 'Ẩm thực Việt Nam phong phú với nhiều món ăn truyền thống...',
    category: 'Ẩm thực',
  },
];

const PostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Tìm bài viết theo ID
  const post = postsData.find((p) => p.id === id);

  if (!post) {
    return <h3>❌ Bài viết không tồn tại.</h3>;
  }

  const handleDelete = () => {
    const confirmDelete = window.confirm('Bạn có chắc muốn xóa bài viết này?');
    if (confirmDelete) {
      alert('Đã xóa bài viết!');
      navigate('/');
    }
  };

  return (
    <div className="post-detail">
      <h2>{post.title}</h2>
      <p>
        🖊 <b>{post.author}</b> | 📅 {post.date} | 📂 {post.category}
      </p>
      <img
        src={post.thumbnail}
        alt={post.title}
        style={{ width: '100%', borderRadius: '8px', marginBottom: '1rem' }}
      />
      <p style={{ lineHeight: '1.6', textAlign: 'justify' }}>{post.content}</p>

      <div style={{ marginTop: '1.5rem' }}>
        <button onClick={() => navigate(-1)} style={{ marginRight: '10px' }}>
          ← Quay lại
        </button>
        <Link to={`/posts/edit/${post.id}`}>
          <button style={{ marginRight: '10px' }}>✏️ Chỉnh sửa</button>
        </Link>
        <button onClick={handleDelete} style={{ color: 'red' }}>
          🗑 Xóa bài viết
        </button>
      </div>
    </div>
  );
};

export default PostDetailPage;

export {};

