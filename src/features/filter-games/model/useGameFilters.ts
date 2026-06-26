import { useMemo, useState } from "react";
import { useDebounce } from "../../../shared/lib/useDebounce";
import { Game } from "../../../entities/game/model/type";

export const useGameFilters = (games: Game[] = []) => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  const debounceSearch = useDebounce(search, 1000);

  const gameTypes = useMemo(() => {
    if (!games) return [];

    const types = games.map((g) => g.gameTypeID);
    return ["all", ...Array.from(new Set(types))];
  }, [games]);

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchSearch = game.gameName
        .toLowerCase()
        .includes(debounceSearch.toLowerCase());

      const matchType = type === "all" || game.gameTypeID === type;

      return matchSearch && matchType;
    });
  }, [debounceSearch, games, type]);

  return { search, setSearch, type, setType, gameTypes, filteredGames };
};
