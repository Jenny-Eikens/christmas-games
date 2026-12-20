"use client";
import { useState } from "react";
import { GameKey, GameScores, Player, GameInfo, Game } from "../types/types.ts";
import { debounce } from "../util/utils.ts";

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

  const games: Game[] = [
    { game: { title: "Game 1", factor: "time" } },
    { game: { title: "Game 2", factor: "amount" } },
    { game: { title: "Game 3", factor: "amount" } },
    { game: { title: "Game 4", factor: "amount" } },
    { game: { title: "Game 5", factor: "amount" } },
    { game: { title: "Game 6", factor: "amount" } },
    { game: { title: "Game 7", factor: "amount" } },   
  ];

  function getTime(time: string) {
    if (!time) return;
    const convertedTime = time.split(":").map((segment) => parseInt(segment, 10));
    console.log("convertedTime: ", convertedTime);
    if (convertedTime.length === 1) return convertedTime;
    convertedTime[0] *= 60;
    const finalTime = convertedTime.reduce((total, cur) => total += cur, 0);
    console.log("finalTime: ", finalTime, " type: ", typeof(finalTime));
    return finalTime;
  }

  function updatePlayerScore(playerId: string, gameKey: GameKey, newScore: number | string) {
    setPlayers(prevPlayers => prevPlayers.map(player => (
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
    )
  }

  //! TODO: Überarbeiten
  function findFastestTime(game: GameKey) {
    for (const player of players) {
      if (player.games[game].score == null) return;
    }
    const sortedPlayers = [...players].sort((a: Player, b: Player) => (
      a.games[game].score - b.games[game].score
    ))
    for (let i = 0; i < players.length; i++) {
      sortedPlayers[i].games[game].points = i + 1;
    }
    console.log(sortedPlayers);
    setPlayers(sortedPlayers);
  }

  return (
    <main>
      <h1>Christmas Games</h1>
      <table className="border border-amber-600">
        <thead>
          <tr>
            <th>Spiel / Spieler*innen</th>
            {players.map((player) => (
              <th key={players.indexOf(player)} className="border border-amber-600">{player.name}</th>
            ))}
          </tr>
        </thead>
        <thead>
          {games.map((game) => (
            <tr key={games.indexOf(game)}>
              <th className="border border-amber-400">{game.game.title}</th>
              {players.map((player) => (
              <td key={player.id}>
                <input key={player.name} type="text" className="border border-amber-400" onChange={(e) => debounce(updatePlayerScore(player.id, "game1", getTime(e.target.value))) } />
              </td>
            ))}
            </tr>
          ))}
        </thead>
      </table>

      <div>
        <h2>Leaderboard</h2>
        {players.map(player => (
          <div key={players.indexOf(player) + 1}>{player.games.game1.score}</div>
        ))}
      </div>
    </main>
  );
}
