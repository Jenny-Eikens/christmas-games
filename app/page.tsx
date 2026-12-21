"use client";
import { useState } from "react";
import { GameKey, Player, GameInfo } from "../types/types";
import { spring, Transition } from "motion/react"
import * as motion from "motion/react-client"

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

  const games: GameInfo[] = [
    { key: "game1", title: "Keks von Gesicht essen", factor: "order" },
    { key: "game2", title: "Game 2", factor: "time" },
    { key: "game3", title: "Game 3", factor: "amount" },
    { key: "game4", title: "Game 4", factor: "amount" },
    { key: "game5", title: "Game 5", factor: "amount" },
    { key: "game6", title: "Game 6", factor: "amount" },
    { key: "game7", title: "Auf der Stelle tanzen", factor: "amount" },
  ];

  function getTime(time: string): any {
    if (!time) return;
    const convertedTime = time.split(":").map((segment) => parseInt(segment, 10));
    if (convertedTime.length === 1) return Number(convertedTime);
    convertedTime[0] *= 60;
    const finalTime = convertedTime.reduce((total, cur) => total += cur, 0);
    return finalTime;
  }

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

  function findOrder(players: Player[], game: GameKey) {
    const sortedPlayers = [...players].sort((a: Player, b: Player) => (
      b.games[game].score - a.games[game].score
    ))
    return sortedPlayers;
  }

  function distributePoints(players: Player[], gameKey: GameKey) {
    const factor = games.find(game => game.key === gameKey)?.factor;
    const sortedPlayers = factor === "time" 
    ? findFastestTime(players, gameKey) : factor === "order"
    ? findOrder(players, gameKey)
    : findHighestScore(players, gameKey);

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
    // wait 3 seconds
    setTimeout(() => {
      // find player, update score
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

        // check if all players have valid scores in game
        if (!updatedPlayers.every(player => player.games[gameKey].score)) {
          return updatedPlayers;
        }

        // if all players have valid scores -> 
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
    <main className="special-elite-regular flex flex-col space-y-6 min-h-screen py-10">
      <div className="text-center space-y-3 mx-auto">
        <h1 className="text-4xl">Weihnachts-Olympiade</h1>
        <table className="max-w-[70vw]">
          <thead>
            <tr>
              <th>Spieler*innen / Spiel</th>
              {players.map((player) => (
                <th key={player.id}> <span className="flex items-center justify-evenly">{player.name} <img src={player?.icon} className="h-7"/></span></th>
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

      <div className="inline-block leaderboard mx-auto space-y-6 p-6 bg-(--ivory)">
        <h2 className="text-3xl underline">Leaderboard</h2>
        <ul className="tracking-wider text-lg">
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
