import { useState } from "react";
import "./App.css";
import heart from "./assets/heart.jpg";
import img1037 from "./assets/IMG_1037.jpg";
import kiss from "./assets/kiss.png";
import img1 from "./assets/1.png";
import img2 from "./assets/2.png";
import img3 from "./assets/3.png";
import img4 from "./assets/4.png";
import img5 from "./assets/5.png";
import img6 from "./assets/6.png";
import img7 from "./assets/7.png";
import img8 from "./assets/8.png";
import img9 from "./assets/9.png";

const phrases = ["te adoro, Rodri", "quiero vernos crecer por siempre", "I LOVE MY BABYBOYWIFE!!!", "después de todo, qué gusto estar vivos, y juntos", "ay Rodrigo, que lindo es tenerte en mi vida", "quiero dormir todas las siestas contigo y ver todas las películas contigo y cocinar todas las recetas contigo y vivir todas las vidas contigo" ];
const images = [heart, img1037, kiss, img1, img2, img3, img4, img5, img6, img7, img8, img9];

export default function App() {
  const [showing, setShowing] = useState("text");
  const [phrase, setPhrase] = useState("FELIZ PRIMER ANIVERSARIO! <333");
  const [image, setImage] = useState(images[0]);

  const changeVibe = () => {
    if (showing === "text") {
      setImage(images[Math.floor(Math.random() * images.length)]);
      setShowing("image");
    } else {
      setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
      setShowing("text");
    }
  }

  return (
    <div className="container" onClick={changeVibe}>
      {showing === "image" && <img src={image} alt="vibe image" />}
      {showing === "text" && <h1>{phrase}</h1>}
    </div>
  );
}
