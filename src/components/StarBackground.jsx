import "../styles/StarBackground.css";

const STARS = Array.from({ length: 36 }, (_, index) => index);
const METEORS = [0, 1, 2, 3];

export const StarBackground = () => {
  return (
    <div className="star-background" aria-hidden="true">
      {STARS.map((id) => (
        <div key={`star-${id}`} className="star-particle" />
      ))}

      {METEORS.map((id) => (
        <span key={`meteor-${id}`} className="meteor-streak" />
      ))}
    </div>
  );
};
