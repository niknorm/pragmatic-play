import styles from './GameFilter.module.css'

type Props = {
    value: string,
    onChange: (value: string) => void;
    options: string[]
}

export const GameFilter = ({
    value, onChange, options,
}: Props) => {
    return (
        <div className={styles.wrapper}>
            <span className={styles.label}>Game Type</span>
            <select className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
            {options.map((t) => (
                <option key={t} value={t}>{t}</option>
            ))}
        </select>
        </div>
        
    )
}