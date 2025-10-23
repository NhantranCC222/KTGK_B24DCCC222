import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";

const PostEditPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleUpdate = (data: any) => {
    alert("Cập nhật thành công!");
    navigate(`/posts/${id}`);
  };

  const mockData = {
    title: "Bài viết mẫu",
    author: "Tác giả A",
    thumbnail: "https://picsum.photos/400/200",
    content: "Nội dung mẫu...",
    category: "Công nghệ",
  };

  return (
    <div>
      <h2>Chỉnh sửa bài viết</h2>
      <PostForm initialData={mockData} onSubmit={handleUpdate} />
    </div>
  );
};

export default PostEditPage;

export {};
