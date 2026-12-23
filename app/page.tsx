"use client";
import { useEffect, useMemo, useState } from "react";
import { GameKey, Player, GameInfo } from "../types/types";
import * as motion from "motion/react-client"
import debounce from "@/util/utils";

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([
    {
      id: "p1",
      name: "Wolfi",
      icon: "/images/santa-claus.png",
      games: {
        game1: {
          score: null,
          points: 0
        },
        game2: {
          score: null,
          points: 0
        },
        game3: {
          score: null,
          points: 0
        },
        game4: {
          score: null,
          points: 0
        },
        game5: {
          score: null,
          points: 0
        },
        game6: {
          score: null,
          points: 0
        },
        game7: {
          score: null,
          points: 0
        },
      }
    },
    {
      id: "p2",
      name: "Mondziege",
      icon: "images/christmas.png",
      games: {
        game1: {
          score: null,
          points: 0
        },
        game2: {
          score: null,
          points: 0
        },
        game3: {
          score: null,
          points: 0
        },
        game4: {
          score: null,
          points: 0
        },
        game5: {
          score: null,
          points: 0
        },
        game6: {
          score: null,
          points: 0
        },
        game7: {
          score: null,
          points: 0
        },
      }
    },
    {
      id: "p3",
      name: "Jenny",
      icon: "/images/snowman.png",
      games: {
        game1: {
          score: null,
          points: 0
        },
        game2: {
          score: null,
          points: 0
        },
        game3: {
          score: null,
          points: 0
        },
        game4: {
          score: null,
          points: 0
        },
        game5: {
          score: null,
          points: 0
        },
        game6: {
          score: null,
          points: 0
        },
        game7: {
          score: null,
          points: 0
        },
      }
    },
    {
      id: "p4",
      name: "Vivi",
      icon: "images/gingerbread.png",
      games: {
        game1: {
          score: null,
          points: 0
        },
        game2: {
          score: null,
          points: 0
        },
        game3: {
          score: null,
          points: 0
        },
        game4: {
          score: null,
          points: 0
        },
        game5: {
          score: null,
          points: 0
        },
        game6: {
          score: null,
          points: 0
        },
        game7: {
          score: null,
          points: 0
        },
      }
    },
    {
      id: "p5",
      name: "Line",
      icon: "images/elf.png",
      games: {
        game1: {
          score: null,
          points: 0
        },
        game2: {
          score: null,
          points: 0
        },
        game3: {
          score: null,
          points: 0
        },
        game4: {
          score: null,
          points: 0
        },
        game5: {
          score: null,
          points: 0
        },
        game6: {
          score: null,
          points: 0
        },
        game7: {
          score: null,
          points: 0
        },
      }
    },

  ]);
  const [isClient, setIsClient] = useState<boolean>(false);
  const games: GameInfo[] = [
    { key: "game1", title: "Keks von Gesicht essen", factor: "order" },
    { key: "game2", title: "Kerzen auspusten", factor: "amount" },
    { key: "game3", title: "Wattebällchen aufsammeln", factor: "amount" },
    { key: "game4", title: "Hungry reindeer", factor: "amount" },
    { key: "game5", title: "Snowball", factor: "time" },
    { key: "game6", title: "Kerze mit Teller auswedeln", factor: "time" },
    { key: "game7", title: "Auf der Stelle tanzen", factor: "order" },
  ];

  // set isClient to true upon component mounting
  useEffect(() => {
    setIsClient(true);
  }, [])

  // check localStorage for player array if component is mounted
  function getStoredPlayers(): Player[] | null {
    if (isClient) {
      const storedPlayers = localStorage.getItem("storedPlayers");
      return storedPlayers ? JSON.parse(storedPlayers) : null;
    }
    return null;
  }

  // check local storage for saved player array upon component mounting, update if found
  useEffect(() => {
    if (isClient) {
      const storedPlayers = getStoredPlayers();
      if (storedPlayers) {
        setPlayers(storedPlayers);
      }
    }
  }, [isClient])

  // when players state changes, write updated state into localStorage
  useEffect(() => {
    if (isClient) {
      const playerList = JSON.stringify(players);
      localStorage.setItem("storedPlayers", playerList);
    }
  }, [players])


  // convert string input to number in seconds
  function getTime(time: string): number {
    console.log("getTime called");
    const convertedTime = time.split(":").map((segment) => parseInt(segment, 10));
    if (convertedTime.length === 1) return Number(convertedTime);
    // calculate seconds from minutes, add to seconds and return total
    convertedTime[0] *= 60;
    const finalTime = convertedTime.reduce((total, cur) => total += cur, 0);
    return finalTime;
  }

  // sort players' time or rank descending
  function sortDescending(players: Player[], game: GameKey) {
    const sortedPlayers = [...players].sort((a: Player, b: Player) => (
      // @ts-ignore
      b.games[game].score - a.games[game].score
    ));
    return sortedPlayers;
  };

  // sort players' scores ascending
  function sortAscending(players: Player[], game: GameKey) {
    const sortedPlayers = [...players].sort((a: Player, b: Player) => (
      // @ts-ignore
      a.games[game].score - b.games[game].score
    ))
    return sortedPlayers;
  }

  // rank players according to game's factor, distribute points by rank
  function distributePoints(players: Player[], gameKey: GameKey) {
    const factor = games.find(game => game.key === gameKey)?.factor;
    const sortedPlayers = factor === "amount"
      ? sortAscending(players, gameKey)
      : sortDescending(players, gameKey);

    return players.map((player) => {
      const rank = sortedPlayers.findIndex((sortedPlayer) => sortedPlayer.id === player.id);
      return {
        ...player,
        games: {
          ...player.games,
          [gameKey]: {
            ...player.games[gameKey],
            points: rank + 1
          }
        }
      }
    })
  };

  // debounce calling updatePlayerScore so reduce calls
  const debouncedUpdatePlayerScore = useMemo(() =>
    debounce((playerId: string, gameKey: GameKey, newScore: string | null) => {
      updatePlayerScore(playerId, gameKey, newScore);
    }, 500),
    []
  );

  // set score of player in game to input value
  function updatePlayerScore(playerId: string, gameKey: GameKey, newScore: string | null) {
    let gameScore: number | null = null;
    // setTimeout(() => {
      // determine if input is duration -> convert if true
      if (typeof newScore === "string") {
        gameScore = games.find((game) => game.key === gameKey)?.factor === "time" ? getTime(newScore) : parseFloat(newScore);
      }
      // find player, update score
      setPlayers(prevPlayers => {
        const updatedPlayers = prevPlayers.map(player => (
          player.id === playerId ? {
            ...player,
            games: {
              ...player.games,
              [gameKey]: {
                ...player.games[gameKey],
                score: gameScore
              }
            }
          } : player
        ))
  
        // check if all players have valid scores in game
        if (!updatedPlayers.every(player => player.games[gameKey].score)) {
          return updatedPlayers;
        }
  
        // if all players have valid scores -> rank players and distribute points accordingly
        return distributePoints(updatedPlayers, gameKey);
      }
      )
    // }, 1500)
  }

  // accumulate total points of player across games
  function sumPoints(player: Player): number {
    const playerGames = player.games;
    let totalPoints = 0;
    for (const game in playerGames) {
      totalPoints += playerGames[game].points;
    }
    return totalPoints;
  };

  return (
    <main className="special-elite-regular flex flex-col space-y-6 min-h-screen py-10">
      <div className="text-center space-y-3 mx-auto">
        <h1 className="text-4xl">Weihnachts-Olympiade</h1>
        <table className="max-w-[75vw]">
          <thead>
            <tr>
              <th>Spieler*innen /<br />Spiel</th>
              {players.map((player) => (
                <th key={player.id}> <span className="flex items-center justify-evenly">{player.name} <img src={player?.icon} className="h-7" /></span></th>
              ))}
            </tr>
          </thead>
          <thead>
            {games.map((game) => (
              <tr key={game.key}>
                <th>{game.title}</th>
                {players.map((player) => (
                  <td key={player.id}>
                    <input
                      key={player.name}
                      type="text"
                      // @ts-ignore
                      defaultValue={
                        player.games[game.key].score
                          ? player.games[game.key].score
                          : ""
                      }
                      className="outline-none"
                      onChange={(e) => {
                        debouncedUpdatePlayerScore(player.id, game.key, e.target.value);
                      }} />
                  </td>
                ))}
              </tr>
            ))}
          </thead>
        </table>
      </div>

      <div className="inline-block leaderboard mx-auto space-y-6 p-6 bg-(--ivory)">
        <h2 className="text-3xl underline">Leaderboard</h2>
        <ul className="tracking-wider text-lg space-y-2">
          {[...players].sort((a: Player, b: Player) => sumPoints(b) - sumPoints(a)).map((player, index) => (
            <motion.li
              key={player.id}
              layout
              transition={{ type: "spring", stiffness: 300, damping: 55 }}
            >
              {index + 1}. {player.name}: {sumPoints(player)} Punkte</motion.li>
          ))}
        </ul>
      </div>
    </main>
  );
}
