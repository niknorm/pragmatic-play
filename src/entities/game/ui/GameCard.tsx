import { Game } from "../model/type";
import styles from './GameCard.module.css'

interface Props {
  game: Game;
}

export const GameCard = ({ game }: Props) => {
  const imageUrl = `https://bsw-dk1.pragmaticplay.net/game_pic/square/200/${game.gameID}.png`;
  return (
    <div className={styles.card}>
      <img src={imageUrl} alt={game.gameName} className={styles.image} loading="lazy" />

      <div className={styles.title}>{game.gameName}</div>
    </div>
  );

 };
