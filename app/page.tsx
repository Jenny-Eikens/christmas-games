"use client";
import { useState } from "react";

export default function Home() {
  type GameKey = string;

  type Game = {
    score: any,
    points: number
  }

  type Player = {
    id: string,
    name: string,
    games: Record<GameKey, Game>
  };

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
  const games: string[] = ["Game 1", "Game 2", "Game 3", "Game 4"];

  function getTime(time: string) {
    const convertedTime = time.split(":").map((segment) => parseInt(segment, 10));
    convertedTime[0] *= 60;
    return convertedTime.reduce((total, cur) => total += cur, 0);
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
      <table>
        <thead>
          <tr>
            <th>Spiel / Spieler*innen</th>
            {players.map((player) => (
              <th key={player.id} className="border border-amber-600">{player.name}</th>
            ))}
          </tr>
        </thead>
        <thead>
          {games.map((game) => (
            <tr key={game}>
              <th>{game}</th>
              {players.map((player) => (
              <td key={player.id}>
                <input key={player.id} type="text" onChange={(e) => updatePlayerScore(player.id, "game1", getTime(e.target.value))} />
              </td>
            ))}
            </tr>
          ))}
        </thead>
      </table>

      <div>
        <h2>Leaderboard</h2>
        {players.map(player => (
          <div key={player.id}>{player.games.game1.score}</div>
        ))}
      </div>
    </main>
  );
}
