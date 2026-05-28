import React from "react";
import { Room } from "../types/game";
import PlayerBadge from "./PlayerBadge";
import DrawPile from "./DrawPile";
import DiscardPile from "./DiscardPile";
import TurnBanner from "./TurnBanner";
import Hand from "./Hand";
import SettingsButton from "./SettingsButton";
import "./GameTable.css";

interface Props {
  room: Room;
  playerId: string;
  onPlayCard: (cardId: string) => void;
  onDrawCard: () => void;
  disabled?: boolean;
}

const PLAYER_POSITIONS: Record<number, string> = {
  0: "p1",
  1: "p2",
  2: "p3",
  3: "p4",
  4: "p5",
  5: "p6",
};

export function GameTable({ room, playerId, onPlayCard, onDrawCard }: Props) {
  const gameState = room.gameState;
  if (!gameState) return <div className="game-container">Loading...</div>;

  const players = gameState.players;
  const currentIndex = gameState.currentPlayerIndex;
  const currentPlayer = players[currentIndex];
  const me = players.find((p) => p.id === playerId)!;
  const others = players.filter((p) => p.id !== playerId);
  const isMyTurn = currentPlayer.id === playerId;

  return (
    <div className="game-container-wrapper">
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="room-box">
          <h2>ROOM: {room.id.substring(0, 8).toUpperCase()}</h2>
          <p>Players: {room.players.length} / {room.maxPlayers}</p>
        </div>
        <SettingsButton />
      </div>

      {/* CENTRAL TABLE */}
      <div className="table"></div>

      {/* OPPONENT BADGES - positioned around table */}
      {others.map((p, idx) => {
        const posClass = PLAYER_POSITIONS[idx] || "p1";
        return (
          <div key={p.id} className={`player-badge-wrapper ${posClass}`}>
            <PlayerBadge
              player={p}
              isCurrent={gameState.players[gameState.currentPlayerIndex]?.id ===
                p.id}
            />
          </div>
        );
      })}

      {/* CENTER BOARD */}
      <div className="center-board">
        <TurnBanner isYourTurn={isMyTurn} playerName={currentPlayer?.name} />
        <div className="piles">
          <div className="pile-wrapper">
            <DrawPile
              count={gameState.deck.length}
              disabled={!isMyTurn}
              onDraw={onDrawCard}
            />
            <p>DRAW PILE</p>
          </div>
          <div className="pile-wrapper">
            <DiscardPile
              top={gameState.discardPile[gameState.discardPile.length - 1] ||
                null}
            />
            <p>DISCARD PILE</p>
          </div>
        </div>
      </div>

      {/* PLAYER HAND */}
      <div className="hand-container">
        <Hand
          cards={me.hand}
          onCardClick={onPlayCard}
          playableCardIds={[]}
          disabled={!isMyTurn}
        />
      </div>

      {/* CURRENT PLAYER BADGE */}
      <div className="player-badge-wrapper you">
        <PlayerBadge player={me} isCurrent={isMyTurn} />
      </div>
    </div>
  );
}

export default GameTable;
