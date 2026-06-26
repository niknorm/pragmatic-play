import { FormEvent, useState } from "react";
import styles from "./GameSearch.module.css";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export const GamesSearch = ({ value, onChange }: Props) => {

    const [localValue, setLocalValue] = useState(value)

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        onChange(localValue)
        setLocalValue('')
    }
  return (
    <form className={styles.wrapper} onSubmit={handleSubmit}>
      <div className={styles.inputWrapper}>
        <img className={styles.icon} src="/icons/search.svg" alt="search" />

        <input
          className={styles.input}
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder="Search"
        />
      </div>

      <button className={styles.button} type="submit">Search</button>
    </form>
  );
};
