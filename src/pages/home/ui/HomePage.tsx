import { GameGrid } from "../../../widgets/games-list/ui/GameGrid"
import styles from './HomePage.module.css'

export const HomePage = () => {
    return (
        <div className={styles.page}>
            <GameGrid />
        </div>
    )
}