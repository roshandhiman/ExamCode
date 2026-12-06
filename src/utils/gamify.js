export function getPlayerStats(papers, progress) {
  let totalXp = 0;
  let totalPossibleXp = 0;
  let totalSolved = 0;
  let totalQuestions = 0;

  for (const paper of papers) {
    totalPossibleXp += paper.totalMarks || 0;
    for (const q of paper.questions) {
      totalQuestions++;
      const p = progress[q.id];
      if (p) {
        totalXp += p.marksEarned || 0;
        if (p.status === 'passed') totalSolved++;
      }
    }
  }

  const xpPerLevel = 25;
  const level = Math.floor(totalXp / xpPerLevel) + 1;
  const xpInLevel = totalXp % xpPerLevel;
  const xpPercent = Math.round((xpInLevel / xpPerLevel) * 100);

  let rank = 'Wood Coder';
  let rankIcon = '🪵';
  let rankColor = '#a3e635';

  if (level >= 22) {
    rank = 'Netherite Master';
    rankIcon = '👑';
    rankColor = '#c084fc';
  } else if (level >= 15) {
    rank = 'Diamond Dev';
    rankIcon = '💎';
    rankColor = '#38bdf8';
  } else if (level >= 10) {
    rank = 'Gold Scholar';
    rankIcon = '🥇';
    rankColor = '#fbbf24';
  } else if (level >= 6) {
    rank = 'Iron Knight';
    rankIcon = '⚔️';
    rankColor = '#e2e8f0';
  } else if (level >= 3) {
    rank = 'Stone Builder';
    rankIcon = '🪨';
    rankColor = '#94a3b8';
  }

  return {
    totalXp,
    totalPossibleXp,
    totalSolved,
    totalQuestions,
    level,
    xpInLevel,
    xpPerLevel,
    xpPercent,
    rank,
    rankIcon,
    rankColor
  };
}
