export function calculateExpectedScore(myRating: number, opponentRating: number): number {
  return 1 / (1 + Math.pow(10, (opponentRating - myRating) / 400));
}

export function calculateNewRating(
  myRating: number,
  opponentRating: number,
  didWin: boolean,
  kFactor = 32
): number {
  const expected = calculateExpectedScore(myRating, opponentRating);
  const actual = didWin ? 1 : 0;
  return Math.round(myRating + kFactor * (actual - expected));
}

export function getTeamRating(playerRatings: number[]): number {
  if (playerRatings.length === 0) return 1500;
  return playerRatings.reduce((a, b) => a + b, 0) / playerRatings.length;
}
