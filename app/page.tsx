"use client";
import { useState, useMemo, useEffect, use } from "react";
import { GameKey, GameScores, Player, GameInfo, Game } from "../types/types";
import { spring, Transition } from "motion/react"
import * as motion from "motion/react-client"
import debounce from "../util/utils";

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([
    {
      id: "p1",
      name: "Wolfi",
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

  const games: GameInfo[] = [
    { key: "game1", title: "Game 1", factor: "time" },
    { key: "game2", title: "Game 2", factor: "amount" },
    { key: "game3", title: "Game 3", factor: "amount" },
    { key: "game4", title: "Game 4", factor: "amount" },
    { key: "game5", title: "Game 5", factor: "amount" },
    { key: "game6", title: "Game 6", factor: "amount" },
    { key: "game7", title: "Game 7", factor: "amount" },
  ];

  function getTime(time: string): any {
    if (!time) return;
    // console.log("getTime called");
    const convertedTime = time.split(":").map((segment) => parseInt(segment, 10));
    if (convertedTime.length === 1) return Number(convertedTime);
    convertedTime[0] *= 60;
    const finalTime = convertedTime.reduce((total, cur) => total += cur, 0);
    // console.log("finalTime: ", finalTime, " type: ", typeof(finalTime));
    return finalTime;
  }

  function isRowComplete(players: Player[], gameKey: GameKey): boolean {
    return (players.every((player) => player.games[gameKey].score))
  };

  function findFastestTime(players: Player[], game: GameKey) {
    const sortedPlayers = [...players].sort((a: Player, b: Player) => (
      b.games[game].score - a.games[game].score
    ));
    return sortedPlayers;
  };

  function findHighestScore(players: Player[], game: GameKey) {
    const sortedPlayers = [...players].sort((a: Player, b: Player) => (
      a.games[game].score - b.games[game].score
    ))
    return sortedPlayers;
  }

  function distributePoints(players: Player[], gameKey: GameKey) {
    const sortedPlayers = (games.find((game) => game.key === gameKey)?.factor === "time") ? findFastestTime(players, gameKey) : findHighestScore(players, gameKey);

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

  function updatePlayerScore(playerId: string, gameKey: GameKey, newScore: number) {
    setTimeout(() => {
      setPlayers(prevPlayers => {
        const updatedPlayers = prevPlayers.map(player => (
          player.id === playerId ? {
            ...player,
            games: {
              ...player.games,
              [gameKey]: {
                ...player.games[gameKey],
                score: newScore
              }
            }
          } : player
        ))

        if (!isRowComplete(updatedPlayers, gameKey)) {
          return updatedPlayers;
        }

        return distributePoints(updatedPlayers, gameKey);
      }
      )
    }, 3000)
  }

  function sumPoints(player: Player): number {
    const playerGames = player.games;
    let totalPoints = 0;
    for (const game in playerGames) {
      totalPoints += playerGames[game].points;
    }
    return totalPoints;
  };

  return (
    <main className="special-elite-regular space-y-6 min-h-screen py-10 border-2 border-black">
      <div className="border-2 border-red-600 flex flex-col justify-center space-y-3 items-center mx-auto">
        <h1 className="text-4xl border border-blue-500">Weihnachts-Olympiade</h1>
        <table className="max-w-[70vw] border-collapse text-(--barn-red) bg-(--ivory)">
          <thead>
            <tr>
              <th>Spieler*innen / Spiel</th>
              {players.map((player) => (
                <th key={player.id}>{player.name}</th>
              ))}
            </tr>
          </thead>
          <thead>
            {games.map((game) => (
              <tr key={game.key}>
                <th>{game.title}</th>
                {players.map((player) => (
                  <td key={player.id}>
                    <input key={player.name} type="text" className="outline-none" onChange={(e) => {
                      updatePlayerScore(player.id, game.key, getTime(e.target.value));
                    }} />
                  </td>
                ))}
              </tr>
            ))}
          </thead>
        </table>
      </div>

      <div className="border-2 border-green-500 flex flex-col items-center space-y-6">
        <h2 className="text-3xl border border-purple-600">Leaderboard</h2>
        <ul className="tracking-wider text-lg">
          {[...players].sort((a: Player, b: Player) => sumPoints(b) - sumPoints(a)).map(player => (
            <motion.li
              key={player.id}
              layout
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
            >
              {player.name}: {sumPoints(player)} Punkte</motion.li>
          ))}
        </ul>
      </div>
    </main>
  );
}
