"use client";

import { getAllTeams, getAllMatches } from "@/data/mockData";
import { calculatePrediction } from "@/lib/prediction/model";
import { generateExplanation } from "@/lib/ai/explanation";
import { Badge } from "@/components/ui/components";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function AnalyticsPage() {
  const matches = getAllMatches();
  const teams = getAllTeams();
  const [activeTab, setActiveTab] = useState<string>("predictions");

  const predictions = useMemo(() => {
    return matches.map(match => ({
      match,
      prediction: calculatePrediction(match),
    }));
  }, []);

  // Stats
  const avgConfidence = useMemo(() => {
    const total = predictions.reduce((sum, p) => sum + p.prediction.dataCompleteness, 0);
    return Math.round(total / predictions.length);
  }, [predictions]);

  const highConfCount = useMemo(() => 
    predictions.filter(p => p.prediction.confidence === "high").length
  , [predictions]);

  const bo1Upsets = useMemo(() => 
    predictions.filter(p => p.match.format === "BO1" && 
      Math.abs(p.prediction.teamAWinProbability - 50) < 15).length
  , [predictions]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-gradient">📊 Аналитика и тренды</h1>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10">
        {[
          { id: "predictions", label: "🎯 Прогнозы" },
          { id: "trends", label: "📈 Тренды" },
          { id: "maps", label: "🗺️ Карты" },
          { id: "players", label: "👤 Игроки" },
          { id: "methodology", label: "🧠 Методология" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? "border-purple-500 text-purple-400"
                : "border-transparent text-white/60 hover:text-white/80"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-gradient-green">{predictions.length}</div>
          <div className="text-sm text-white/60 mt-1">Матчей проанализировано</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-gradient-gold">{avgConfidence}%</div>
          <div className="text-sm text-white/60 mt-1">Средняя полнота данных</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-gradient-blue">{highConfCount}</div>
          <div className="text-sm text-white/60 mt-1">Высокая уверенность</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-gradient">{bo1Upsets}</div>
          <div className="text-sm text-white/60 mt-1">Рискованных BO1</div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "predictions" && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold">🎯 Прогнозы матчей</h2>
          {predictions.map(({ match, prediction }) => (
            <div key={match.id} className="glass rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Badge variant={match.importance === "very_high" ? "danger" : match.importance === "high" ? "warning" : "info"}>
                    {match.tournament}
                  </Badge>
                  <span className="text-sm text-white/50">{match.format}</span>
                  <span className="text-sm text-white/50">{new Date(match.startTime).toLocaleDateString('ru-RU')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={prediction.confidence === "high" ? "success" : prediction.confidence === "medium" ? "warning" : "danger"}>
                    {prediction.confidence === "high" ? "🟢 Высокая" : prediction.confidence === "medium" ? "🟡 Средняя" : "🔴 Низкая"}
                  </Badge>
                  <span className="text-xs text-white/40">{prediction.dataCompleteness}% данных</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex-1 text-right">
                  <h3 className="text-lg font-bold text-white">{match.teamA.shortName}</h3>
                  <div className="text-2xl font-bold text-gradient-green">{prediction.teamAWinProbability}%</div>
                </div>
                <div className="px-4">
                  <span className="text-white/30 font-bold">VS</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white">{match.teamB.shortName}</h3>
                  <div className="text-2xl font-bold text-gradient-gold">{prediction.teamBWinProbability}%</div>
                </div>
              </div>

              {/* Factors */}
              <div className="flex flex-wrap gap-2 mb-3">
                {prediction.mainFactors.slice(0, 3).map((factor, i) => (
                  <span key={i} className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded">
                    ✅ {factor}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {prediction.risks.slice(0, 2).map((risk, i) => (
                  <span key={i} className="text-xs bg-yellow-500/10 text-yellow-400 px-2 py-1 rounded">
                    ⚠️ {risk}
                  </span>
                ))}
              </div>

              <Link 
                href={`/matches/${match.id}`} 
                className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
              >
                Подробный разбор →
              </Link>
            </div>
          ))}
        </div>
      )}

      {activeTab === "trends" && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold">📈 Тренды команд</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map(team => (
              <div key={team.id} className="glass rounded-xl p-5">
                <Link href={`/teams/${team.id}`}>
                  <h3 className="text-lg font-bold text-white hover:text-purple-300 transition-colors">{team.name}</h3>
                </Link>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Winrate 5 матчей</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-white/10 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${team.winrate5 >= 0.6 ? 'bg-green-500' : team.winrate5 >= 0.4 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${team.winrate5 * 100}%` }}
                        />
                      </div>
                      <span className={`font-medium ${team.winrate5 >= 0.6 ? 'text-green-400' : team.winrate5 >= 0.4 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {Math.round(team.winrate5 * 100)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Winrate 10 матчей</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-white/10 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${team.winrate10 >= 0.6 ? 'bg-green-500' : team.winrate10 >= 0.4 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${team.winrate10 * 100}%` }}
                        />
                      </div>
                      <span className={`font-medium ${team.winrate10 >= 0.6 ? 'text-green-400' : team.winrate10 >= 0.4 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {Math.round(team.winrate10 * 100)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Разница раундов</span>
                    <span className={`font-medium ${team.roundDiff > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {team.roundDiff > 0 ? '+' : ''}{team.roundDiff}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">vs Top 5</span>
                    <span className={`font-medium ${team.vsTop5Winrate >= 0.5 ? 'text-green-400' : 'text-red-400'}`}>
                      {Math.round(team.vsTop5Winrate * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "maps" && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold">🗺️ Статистика по картам</h2>
          {["Mirage", "Inferno", "Nuke", "Ancient", "Anubis", "Dust2", "Train"].map(mapName => {
            const teamsOnMap = teams
              .map(team => ({
                team,
                stats: team.mapStats[mapName as keyof typeof team.mapStats],
              }))
              .filter(item => item.stats)
              .sort((a, b) => (b.stats?.winRate || 0) - (a.stats?.winRate || 0));

            return (
              <div key={mapName} className="glass rounded-xl p-5">
                <h3 className="text-lg font-bold mb-3 text-white">{mapName}</h3>
                <div className="space-y-3">
                  {teamsOnMap.map(({ team, stats }) => (
                    <div key={team.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Link href={`/teams/${team.id}`} className="font-medium text-white hover:text-purple-300 transition-colors min-w-[120px]">
                          {team.shortName}
                        </Link>
                        <span className="text-xs text-white/40">{stats?.matchesPlayed} матчей</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-32 bg-white/10 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${stats?.winRate && stats.winRate >= 0.65 ? 'bg-green-500' : stats?.winRate && stats.winRate >= 0.5 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${(stats?.winRate || 0) * 100}%` }}
                          />
                        </div>
                        <span className={`text-sm font-medium w-12 text-right ${
                          stats?.winRate && stats.winRate >= 0.65 ? 'text-green-400' : 
                          stats?.winRate && stats.winRate >= 0.5 ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {Math.round((stats?.winRate || 0) * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === "players" && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold">👤 Рейтинг игроков</h2>
          <div className="glass rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5 text-white/50 border-b border-white/10">
                  <th className="text-center py-3 px-3 w-12">#</th>
                  <th className="text-left py-3 px-3">Игрок</th>
                  <th className="text-left py-3 px-3">Команда</th>
                  <th className="text-right py-3 px-3">Rating</th>
                  <th className="text-right py-3 px-3">K/D</th>
                  <th className="text-right py-3 px-3">ADR</th>
                  <th className="text-right py-3 px-3">Impact</th>
                  <th className="text-right py-3 px-3">HS%</th>
                </tr>
              </thead>
              <tbody>
                {teams
                  .flatMap(team => team.players.map(p => ({ ...p, team: team.shortName, teamId: team.id })))
                  .sort((a, b) => b.rating - a.rating)
                  .map((player, i) => (
                    <tr key={player.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-3 px-3 text-center text-white/40">{i + 1}</td>
                      <td className="py-3 px-3">
                        <Link href={`/players/${player.id}`} className="font-bold text-white hover:text-purple-300 transition-colors">
                          {player.nickname}
                        </Link>
                      </td>
                      <td className="py-3 px-3">
                        <Link href={`/teams/${player.teamId}`} className="text-blue-400 hover:text-blue-300 transition-colors">
                          {player.team}
                        </Link>
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-green-400">{player.rating.toFixed(2)}</td>
                      <td className="py-3 px-3 text-right text-white/80">{player.kd.toFixed(2)}</td>
                      <td className="py-3 px-3 text-right text-white/80">{player.adr.toFixed(1)}</td>
                      <td className="py-3 px-3 text-right text-white/80">{player.impact.toFixed(2)}</td>
                      <td className="py-3 px-3 text-right text-white/80">{player.headshotPercentage}%</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "methodology" && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold">🧠 Методология прогноза</h2>

          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-3 text-gradient">Алгоритм расчёта</h3>
            <p className="text-white/70 mb-4">
              Наша модель прогнозирования анализирует более 30 статистических показателей по 7 группам факторов, 
              каждая из которых имеет настраиваемый вес. Итоговая вероятность победы рассчитывается через 
              сигмоидальную функцию, с коррекцией на формат матча (BO1/BO3/BO5).
            </p>
            
            <div className="space-y-4">
              <FactorRow name="Общая сила команды" weight="20%" description="Мировой рейтинг, Elo, результаты за последние месяцы, уровень соперников" color="green" />
              <FactorRow name="Текущая форма" weight="15%" description="Последние 5–10 матчей, серия побед/поражений, качество соперников, разница раундов" color="blue" />
              <FactorRow name="Карты и veto" weight="20%" description="Winrate на картах, частота выбора/банов, слабые карты соперника, формат матча" color="purple" />
              <FactorRow name="Индивидуальная форма" weight="15%" description="Рейтинг игроков, K/D, ADR, impact, clutch, стабильность" color="orange" />
              <FactorRow name="История личных встреч" weight="7%" description="Последние матчи между командами, релевантность с учётом изменений состава" color="yellow" />
              <FactorRow name="Контекст матча" weight="13%" description="LAN/online, стадия турнира, давление, мотивация, усталость, замены" color="red" />
              <FactorRow name="Рыночные данные" weight="10%" description="Букмекерские коэффициенты, изменение коэффициентов, расхождение с моделью" color="gray" />
            </div>
          </div>

          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-3 text-gradient-gold">Уровень уверенности</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Badge variant="success">🟢 Высокая</Badge>
                <span className="text-sm text-white/70">Все факторы согласованы, данные полные (score &gt; 70%)</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="warning">🟡 Средняя</Badge>
                <span className="text-sm text-white/70">Некоторые факторы противоречат друг другу или данные неполные (score 50-70%)</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="danger">🔴 Низкая</Badge>
                <span className="text-sm text-white/70">Недостаточно данных или значительные противоречия в факторах (score &lt; 50%)</span>
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-3 text-gradient-blue">Коррекция по формату</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Badge variant="danger">BO1</Badge>
                <span className="text-sm text-white/70">+25% рандома — вероятности подтягиваются к 50/50. Выше шанс upset.</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="info">BO3</Badge>
                <span className="text-sm text-white/70">Стандартный прогноз без коррекции. Наиболее стабильный формат.</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="success">BO5</Badge>
                <span className="text-sm text-white/70">+15% преимущества для более сильной команды. Снижает вероятность случайного результата.</span>
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-6 border border-yellow-500/20">
            <p className="text-sm text-yellow-400/80">
              ⚠️ Прогнозы на сайте являются аналитической оценкой на основе доступной статистики и открытых данных. 
              Они не гарантируют исход матча и не являются финансовой или букмекерской рекомендацией.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function FactorRow({ name, weight, description, color }: { 
  name: string; 
  weight: string; 
  description: string; 
  color: string;
}) {
  const colors: Record<string, string> = {
    green: "text-green-400 border-green-500/30 bg-green-500/5",
    blue: "text-blue-400 border-blue-500/30 bg-blue-500/5",
    purple: "text-purple-400 border-purple-500/30 bg-purple-500/5",
    orange: "text-orange-400 border-orange-500/30 bg-orange-500/5",
    yellow: "text-yellow-400 border-yellow-500/30 bg-yellow-500/5",
    red: "text-red-400 border-red-500/30 bg-red-500/5",
    gray: "text-gray-400 border-gray-500/30 bg-gray-500/5",
  };
  return (
    <div className={`p-3 rounded-lg border ${colors[color]}`}>
      <div className="flex items-center justify-between mb-1">
        <span className="font-medium text-white">{name}</span>
        <span className="text-sm font-bold">{weight}</span>
      </div>
      <p className="text-xs text-white/60">{description}</p>
    </div>
  );
}
