import { useState } from "react";
import "./App.css";

function App() {
  const [post, setPost] = useState("");

const [platforms, setPlatforms] = useState([]);
const [message, setMessage] = useState("");
const [image, setImage] = useState(null);
  const limits = {
  Facebook: 5000,
  Instagram: 2200,
  "X (Twitter)": 280,
  LinkedIn: 3000,
};

const togglePlatform = (platform) => {
  if (platforms.includes(platform)) {
    setPlatforms(platforms.filter((p) => p !== platform));
  } else {
    setPlatforms([...platforms, platform]);
  }
};
const hasPlatformSelected = platforms.length > 0;

const isPostValid = platforms.every(
  (platform) => post.length <= limits[platform]
);

const canPublish =
  hasPlatformSelected &&
  post.trim() !== "" &&
  isPostValid;
  return (
    <div className="container">
      <h1>Create New Post</h1>
      <p className="subtitle">
Create engaging posts for multiple social media platforms effortlessly.
</p>

      <div className="section">
        <h3>Select Platform</h3>

        <label>
  <input
    type="checkbox"
    checked={platforms.includes("Facebook")}
    onChange={() => togglePlatform("Facebook")}
  />
  Facebook
</label>

<label>
  <input
    type="checkbox"
    checked={platforms.includes("Instagram")}
    onChange={() => togglePlatform("Instagram")}
  />
  Instagram
</label>

<label>
  <input
    type="checkbox"
    checked={platforms.includes("X (Twitter)")}
    onChange={() => togglePlatform("X (Twitter)")}
  />
  X (Twitter)
</label>

<label>
  <input
    type="checkbox"
    checked={platforms.includes("LinkedIn")}
    onChange={() => togglePlatform("LinkedIn")}
  />
  LinkedIn
</label>
      </div>

      <div className="section">
        <h3>Write your Post</h3>

        <textarea
          rows="8"
          placeholder="What's on your mind?"
          value={post}
          onChange={(e) => setPost(e.target.value)}
        ></textarea>

        <p className="counter">
  Characters : {post.length}
</p>

{platforms.length === 0 && (
  <p style={{ color: "orange" }}>
    Please select at least one platform.
  </p>
)}

{platforms.map((platform) => {
  const limit = limits[platform];
  const remaining = limit - post.length;

  return (
    <p
      key={platform}
      style={{
        color: remaining < 0 ? "red" : "green",
      }}
    >
      {platform}:{" "}
      {remaining < 0
        ? `Exceeded by ${-remaining} characters`
        : `${remaining} characters remaining`}
    </p>
  );
})}
{!hasPlatformSelected && (
  <p style={{ color: "orange", fontWeight: "bold" }}>
    ⚠ Please select at least one platform.
  </p>
)}

{hasPlatformSelected && post.trim() === "" && (
  <p style={{ color: "orange", fontWeight: "bold" }}>
    ⚠ Please write something before publishing.
  </p>
)}

{hasPlatformSelected && post.trim() !== "" && isPostValid && (
  <p style={{ color: "green", fontWeight: "bold" }}>
    ✅ Your post is ready to publish.
  </p>
)}
      </div>

      <div className="section">
        <h3>Upload Image</h3>
        <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    if (e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  }}
/>
{image && (
  <div style={{ marginTop: "20px" }}>
    <img
      src={image}
      alt="Preview"
      style={{
        width: "250px",
        borderRadius: "10px",
        border: "2px solid #ccc"
      }}
    />
  </div>
)}
      </div>

<button
  disabled={!canPublish}
  onClick={() => {
    setMessage("✅ Post published successfully!");

    setPost("");
    setPlatforms([]);
    setImage(null);
  }}
>
  Publish Post
</button>
{message && (
  <p
    style={{
      color: "green",
      marginTop: "15px",
      fontWeight: "bold",
      textAlign: "center",
    }}
  >
    {message}
  </p>
)}  
 </div>
  );
}

export default App;