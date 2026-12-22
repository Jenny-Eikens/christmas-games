export type GameKey = string;

export type GameScores = {
score: number | null,
points: number
}

export type Player = {
id: string,
name: string,
icon: string,
games: Record<GameKey, GameScores>
};

export type GameInfo = {
key: GameKey,
title: string,
factor: string
};

export type Game = Record<GameKey, GameInfo>;