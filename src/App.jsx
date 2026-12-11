import { useState, useEffect, useRef } from "react";
import "./App.css";
import heart from "./assets/heart.jpg";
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
import honeybee from "./assets/honeybee.mp3";

const phrases = ["te adoro, Rodrigooooo", "quiero vernos crecer por siempre", "I LOVE MY BABYBOYWIFE!!!", "después de todo, qué gusto estar vivos, y juntos", "ay Rodrigo, que lindo es tenerte en mi vida", "quiero dormir todas las siestas contigo y ver todas las películas contigo y cocinar todas las recetas contigo y vivir todas las vidas contigo" ];
const images = [heart, kiss, img1, img2, img3, img4, img5, img6, img7, img8, img9];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

export default function App() {
  const [showing, setShowing] = useState("text");
  const [phrase, setPhrase] = useState("FELIZ PRIMER ANIVERSARIO! <333");
  const [image, setImage] = useState(images[0]);
  const [imgQueue, setImgQueue] = useState(() => shuffle(images));
  const [phraseQueue, setPhraseQueue] = useState(() => shuffle(phrases));
  const audioRef = useRef(new Audio(honeybee));

  useEffect(() => {
    audioRef.current.loop = true;
  }, []);


  const changeMedia = () => {
    audioRef.current.play();
    if (showing === "text") {
      const queue = imgQueue.length ? imgQueue : shuffle(images);
      setImage(queue[0]);
      setImgQueue(queue.slice(1));
      setShowing("image");
    } else {
      const queue = phraseQueue.length ? phraseQueue : shuffle(phrases);
      setPhrase(queue[0]);
      setPhraseQueue(queue.slice(1));
      setShowing("text");
    }
  }

  return (
    <div className="container" onClick={changeMedia}>
      <div className="content">
      <audio src={honeybee} autoPlay />
      {showing === "image" && <img src={image} alt="vibe image" />}
      {showing === "text" && <h1>{phrase}</h1>}
      </div>
    </div>
  );
}
