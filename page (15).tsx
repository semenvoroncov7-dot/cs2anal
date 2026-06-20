"use client";

import { config, setWeights, getWeights, PredictionWeights } from "@/config";
import { getAllTeams, getAllMatches } from "@/data/mockData";
import { calculatePrediction } from "@/lib/prediction/model";
import { Badge, ProgressBar } from "@/components/ui/components";
import { useState, useMemo } from "react";

export default function AdminPage() {
  const teams = getAllTeams();
  const matches = getAllMatches();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [weights, setLocalWeights] = useState<PredictionWeights>(getWeights());
  const [manualMatch, setManualMatch] = useState({
    teamA: "",
    teamB: "",
    format: "BO3" as "BO1" | "BO3" | "BO5",
    tournament: "",
    isLan: true,
  });

  const predictions = useMemo(() => {
    return matches.map(match => calculatePrediction(match));
  }, []);

  const handleWeightChange = (key: keyof PredictionWeights, value: number) => {
    const newWeights = { ...weights, [key]: value };
    setLocalWeights(newWeights);
    setWeights(newWeights);
  };

  const totalWeight = Object.values(weights).reduce((sum, w) => sum + w, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-gradient">⚙️ Админ-панель</h1>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10">
        {[
          { id: "dashboard", label: "📊 Дашборд" },
          { id: "matches", label: "🎮 Матчи" },
          { id: "teams", label: "👥 Команды" },
          { id: "weights", label: "⚖️ Веса модели" },
          { id: "predict", label: "🔮 Ручной прогноз" },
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

      {/* Dashboard */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-gradient-green">{matches.length}</div>
              <div className="text-sm text-white/60 mt-1">Матчей</div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-gradient-gold">{teams.length}</div>
              <div className="text-sm text-white/60 mt-1">Команд</div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-gradient-blue">{teams.reduce((sum, t) => sum + t.players.length, 0)}</div>
              <div className="text-sm text-white/60 mt-1">Игроков</div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-gradient">{Math.round(predictions.reduce((sum, p) => sum + p.dataCompleteness, 0) / predictions.length)}%</div>
              <div className="text-sm text-white/60 mt-1">Средн. полнота</div>
            </div>
          </div>

          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">📅 Последние обновления данных</h3>
            {matches.map(match => (
              <div key={match.id} className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-white/80">{match.teamA.shortName} vs {match.teamB.shortName}</span>
                <span className="text-xs text-white/50">
                  {new Date(match.lastDataUpdate).toLocaleString('ru-RU')}
                </span>
                <Badge variant={match.status === "upcoming" ? "success" : "default"}>{match.status}</Badge>
              </div>
            ))}
          </div>

          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">⚠️ Проблемы с данными</h3>
            {matches.filter(m => m.sources.some(s => s.dataCompleteness < 90)).map(match => (
              <div key={match.id} className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-white/80">{match.teamA.shortName} vs {match.teamB.shortName}</span>
                <div className="flex gap-2">
                  {match.sources.filter(s => s.dataCompleteness < 90).map(source => (
                    <Badge key={source.name} variant="warning">{source.name}: {source.dataCompleteness}%</Badge>
                  ))}
                </div>
              </div>
            ))}
            {matches.every(m => m.sources.every(s => s.dataCompleteness >= 90)) && (
              <p className="text-white/60">Нет проблем с данными ✅</p>
            )}
          </div>
        </div>
      )}

      {/* Matches */}
      {activeTab === "matches" && (
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4">🎮 Управление матчами</h3>
          <div className="space-y-4">
            {matches.map(match => (
              <div key={match.id} className="p-4 bg-white/5 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white">{match.teamA.shortName} vs {match.teamB.shortName}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="info">{match.format}</Badge>
                    <Badge variant={match.status === "upcoming" ? "success" : "default"}>{match.status}</Badge>
                  </div>
                </div>
                <div className="text-sm text-white/60">
                  {match.tournament} • {match.stage} • {new Date(match.startTime).toLocaleString('ru-RU')}
                </div>
                <div className="mt-2 flex gap-2">
                  <button className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm transition-colors">
                    ✏️ Редактировать
                  </button>
                  <button className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm transition-colors">
                    🗑️ Удалить
                  </button>
                  <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors">
                    🔄 Пересчитать
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
            ➕ Добавить матч
          </button>
        </div>
      )}

      {/* Teams */}
      {activeTab === "teams" && (
        <div className="space-y-4">
          {teams.map(team => (
            <div key={team.id} className="glass rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-white">{team.name}</h3>
                <div className="flex gap-2">
                  <Badge variant="info">#{team.worldRanking}</Badge>
                  <Badge variant="success">{team.players.length} игроков</Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {team.players.map(p => (
                  <Badge key={p.id} variant={p.standIn ? "danger" : "default"}>
                    {p.nickname}{p.standIn ? " (stand-in)" : ""}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm transition-colors">
                  ✏️ Редактировать
                </button>
                <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors">
                  📋 Обновить состав
                </button>
                <button className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm transition-colors">
                  📰 Добавить новость
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Weights */}
      {activeTab === "weights" && (
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4">⚖️ Настройка весов модели</h3>
          <p className="text-sm text-white/60 mb-6">
            Веса определяют, насколько каждый фактор влияет на итоговый прогноз. 
            Сумма всех весов должна быть равна 1.0 (100%).
          </p>

          <div className="space-y-4">
            {Object.entries(weights).map(([key, value]) => (
              <div key={key} className="flex items-center gap-4">
                <label className="text-sm text-white/80 w-48">
                  {key === "teamStrength" ? "Общая сила команды" :
                   key === "recentForm" ? "Текущая форма" :
                   key === "mapPool" ? "Карты и veto" :
                   key === "playerForm" ? "Индивидуальная форма" :
                   key === "h2h" ? "Личные встречи" :
                   key === "context" ? "Контекст матча" :
                   "Рыночные данные"}
                </label>
                <input
                  type="range"
                  min="0"
                  max="0.3"
                  step="0.01"
                  value={value}
                  onChange={e => handleWeightChange(key as keyof PredictionWeights, parseFloat(e.target.value))}
                  className="flex-1"
                />
                <span className="text-sm font-bold text-white w-12 text-right">{Math.round(value * 100)}%</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-white/60">Сумма весов:</span>
            <span className={`text-lg font-bold ${Math.abs(totalWeight - 1) < 0.01 ? 'text-green-400' : 'text-red-400'}`}>
              {Math.round(totalWeight * 100)}% {Math.abs(totalWeight - 1) < 0.01 ? '✅' : '❌'}
            </span>
          </div>

          <div className="mt-4 flex gap-2">
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
              💾 Сохранить
            </button>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors">
              🔄 Сбросить
            </button>
          </div>
        </div>
      )}

      {/* Manual Predict */}
      {activeTab === "predict" && (
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4">🔮 Ручной прогноз</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="text-sm text-white/60 block mb-2">Команда A</label>
              <select
                value={manualMatch.teamA}
                onChange={e => setManualMatch({ ...manualMatch, teamA: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="">Выберите команду</option>
                {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm text-white/60 block mb-2">Команда B</label>
              <select
                value={manualMatch.teamB}
                onChange={e => setManualMatch({ ...manualMatch, teamB: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="">Выберите команду</option>
                {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-sm text-white/60 block mb-2">Формат</label>
              <select
                value={manualMatch.format}
                onChange={e => setManualMatch({ ...manualMatch, format: e.target.value as "BO1" | "BO3" | "BO5" })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="BO1">BO1</option>
                <option value="BO3">BO3</option>
                <option value="BO5">BO5</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-white/60 block mb-2">Турнир</label>
              <input
                type="text"
                value={manualMatch.tournament}
                onChange={e => setManualMatch({ ...manualMatch, tournament: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                placeholder="Название турнира"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 block mb-2">Тип</label>
              <select
                value={manualMatch.isLan ? "lan" : "online"}
                onChange={e => setManualMatch({ ...manualMatch, isLan: e.target.value === "lan" })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="lan">LAN</option>
                <option value="online">Online</option>
              </select>
            </div>
          </div>

          {manualMatch.teamA && manualMatch.teamB && manualMatch.teamA !== manualMatch.teamB && (
            <ManualPredictionResult 
              teamA={teams.find(t => t.id === manualMatch.teamA)!}
              teamB={teams.find(t => t.id === manualMatch.teamB)!}
              format={manualMatch.format}
              isLan={manualMatch.isLan}
            />
          )}
        </div>
      )}
    </div>
  );
}

function ManualPredictionResult({ teamA, teamB, format, isLan }: { 
  teamA: import("@/types").Team; 
  teamB: import("@/types").Team;
  format: "BO1" | "BO3" | "BO5";
  isLan: boolean;
}) {
  const mockMatch = {
    id: "manual",
    teamA,
    teamB,
    tournament: "Manual",
    stage: "Manual",
    startTime: new Date().toISOString(),
    format,
    isLan,
    region: "Manual",
    importance: "medium" as const,
    status: "upcoming" as const,
    sources: [{ name: "Manual", url: "", lastUpdated: new Date().toISOString(), dataCompleteness: 100 }],
    lastDataUpdate: new Date().toISOString(),
  };

  const prediction = calculatePrediction(mockMatch);

  return (
    <div className="glass rounded-xl p-6 border border-purple-500/30">
      <h4 className="text-lg font-bold mb-4 text-gradient">Результат прогноза</h4>
      
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="text-center">
          <h5 className="font-bold text-white mb-2">{teamA.shortName}</h5>
          <div className="text-4xl font-bold text-gradient-green">{prediction.teamAWinProbability}%</div>
        </div>
        <div className="text-center">
          <h5 className="font-bold text-white mb-2">{teamB.shortName}</h5>
          <div className="text-4xl font-bold text-gradient-gold">{prediction.teamBWinProbability}%</div>
        </div>
      </div>

      <div className="h-3 rounded-full overflow-hidden bg-white/10 flex mb-4">
        <div className="bg-gradient-to-r from-green-600 to-green-400" style={{ width: `${prediction.teamAWinProbability}%` }} />
        <div className="bg-gradient-to-r from-orange-400 to-orange-600" style={{ width: `${prediction.teamBWinProbability}%` }} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/60">Уверенность</span>
          <Badge variant={prediction.confidence === "high" ? "success" : prediction.confidence === "medium" ? "warning" : "danger"}>
            {prediction.confidence === "high" ? "🟢 Высокая" : prediction.confidence === "medium" ? "🟡 Средняя" : "🔴 Низкая"}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/60">Полнота данных</span>
          <span className="text-sm font-bold text-white">{prediction.dataCompleteness}%</span>
        </div>
      </div>

      <div className="mt-4">
        <h5 className="text-sm font-medium text-green-400 mb-2">Основные факторы:</h5>
        <ul className="space-y-1">
          {prediction.mainFactors.map((factor, i) => (
            <li key={i} className="text-sm text-white/80">✅ {factor}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <h5 className="text-sm font-medium text-yellow-400 mb-2">Риски:</h5>
        <ul className="space-y-1">
          {prediction.risks.map((risk, i) => (
            <li key={i} className="text-sm text-white/80">⚠️ {risk}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <h5 className="text-sm font-medium text-purple-400 mb-2">Прогноз по картам:</h5>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {prediction.mapPredictions.map(mp => (
            <div key={mp.map} className="flex items-center justify-between p-2 bg-white/5 rounded-lg text-sm">
              <span className="text-white/80">{mp.map}</span>
              <span className="text-white/60">
                {mp.teamAWinProb}% — {mp.teamBWinProb}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
