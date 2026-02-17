import React, { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        const postsWithStatus = data.posts.map((post, index) => ({
          ...post,
          status: index < data.posts.length / 2 // половина true, половина false
        }));

        setPosts(postsWithStatus);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Ошибка:", error);
        setLoading(false);
      });
  }, []);

  const deletePost = (id) => {
    const filteredPosts = posts.filter((post) => post.id !== id);
    setPosts(filteredPosts);
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Список постов</h1>

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <p>Status: {post.status ? "True" : "False"}</p>

          <button onClick={() => deletePost(post.id)}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
