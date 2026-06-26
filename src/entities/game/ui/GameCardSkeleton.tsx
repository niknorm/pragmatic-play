import styles from './GameCardSkeleton.module.css'

export const GameCardSkeleton = () => {
    return (
        <div className={styles.card}>
            <div className={styles.image} />
            <div className={styles.title} />
        </div>
    )
}