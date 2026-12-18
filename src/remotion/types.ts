export interface CameraState {
  scale: number;
  x: number;
  y: number;
  rotation: number;
}

export interface DustParticleData {
  id: number;
  initialX: number;
  initialY: number;
  size: number;
  speedX: number;
  speedY: number;
  phase: number;
  baseOpacity: number;
}

export interface CardPacketProps {
  x: number;
  y: number;
  rotation: number;
  scale?: number;
  cardCount: number;
  highlight?: boolean;
}
