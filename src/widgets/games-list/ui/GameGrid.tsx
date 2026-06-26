import { useGetGamesQuery } from "../../../entities/game/api/gamesApi";
import { GameCard } from "../../../entities/game/ui/GameCard";
import styles from "./GamesGrid.module.css";
import { useGameFilters } from "../../../features/filter-games/model/useGameFilters";
import { GameFilter } from "../../../features/filter-games/ui/GamesFilter";
import { GamesSearch } from "../../../features/search-games/ui/GamesSearch";
import { useRef, useState } from "react";
import { useInfiniteScroll } from "../../../shared/lib/useInfiniteScroll";
import { GameCardSkeleton } from "../../../entities/game/ui/GameCardSkeleton";

export const GameGrid = () => {
  const { data = [], isLoading } = useGetGamesQuery();
  const [visibleCount, setVisibleCount] = useState(20);

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const { search, setSearch, type, setType, filteredGames, gameTypes } =
    useGameFilters(data);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 20);
  };
  useInfiniteScroll({
    ref: loadMoreRef,
    onLoadMore: loadMore,
    disabled: visibleCount >= filteredGames.length,
  });

  const visibleGames = filteredGames.slice(0, visibleCount);

  const handleReset = () => {
    setSearch("");
    setType("all");
  };

  if (isLoading || !data.length)
    return (
      <div className={styles.gamesGrid}>
        {Array.from({ length: 50 }).map((_, i) => (
          <GameCardSkeleton key={i} />
        ))}
      </div>
    );

  return (
    <>
      <div className={styles.topBar}>
        <div className={styles.filterBox}>
          <GameFilter value={type} onChange={setType} options={gameTypes} />
        </div>
        <div className={styles.searchBox}>
          <GamesSearch value={search} onChange={setSearch} />
        </div>
      </div>
      <div className={styles.gamesHeader}>
        <img className={styles.logo} src="/icons/icon.svg" alt="logo" />
        <span>Pragmatic play</span>
      </div>
      {filteredGames.length === 0 ? (
        <div className={styles.empty}>
          <p>No games found</p>
          <button onClick={handleReset}>Reset</button>
        </div>
      ) : (
        <div className={styles.gamesGrid}>
          {visibleGames.map((game) => (
            <GameCard key={game.gameID} game={game} />
          ))}
        </div>
      )}

      <div ref={loadMoreRef}></div>
    </>
  );
};
