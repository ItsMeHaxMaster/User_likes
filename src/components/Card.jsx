import { Heart, HeartOff } from "lucide-react";
import { useState } from "react";
import "./Card.css";

const Card = ({ name, email, picture }) => {
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    if (!isLiked) {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  const handleDislike = () => {
    setLikes(likes - 1);
    setIsLiked(false);
  };

  return (
    <div className="card">
      <div className="card-header">
        <img src={picture.large} alt={`${name.first} ${name.last}`} />
        <div className="card-info">
          <h2>{`${name.title} ${name.first} ${name.last}`}</h2>
          <label id="likes">Likes: {likes}</label>
        </div>
      </div>
      <div className="card-footer">
        <p>{email}</p>
        <div className="button-group">
          <button className="like-btn" onClick={handleLike} disabled={isLiked}>
            <Heart />
          </button>
          <button
            className="dislike-btn"
            onClick={handleDislike}
            disabled={!isLiked}
          >
            <HeartOff />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
