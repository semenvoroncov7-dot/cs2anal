"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/components";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-black text-gradient">ℹ️ О проекте</h1>

      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gradient">🎮 CS2 Analytics</h2>
        <p className="text-white/70 mb-4">
          Аналитическая платформа для матчей по Counter-Strike 2. Мы собираем данные из открытых источников, 
          анализируем команды по большому количеству факторов и выдаём прогноз на победу каждой команды в процентах.
        </p>
        <p className="text-white/70">
          Сервис не просто показывает процент победы, а подробно объясняет, почему прогноз именно такой: 
          какие статистические показатели повлияли, какая команда сильнее по картам, форме, игрокам, 
          истории встреч и другим факторам.
        </p>
      </div>

      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gradient-gold">🧠 Как работает модель</h2>
        <p className="text-white/70 mb-6">
          Наша модель прогнозирования анализирует более 30 статистических показателей по 7 группам факторов, 
          каждая из которых имеет настраиваемый вес. Итоговая вероятность победы рассчитывается через 
          сигмоидальную функцию, с коррекцией на формат матча (BO1/BO3/BO5).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white/5 rounded-lg">
            <h3 className="font-bold text-green-400 mb-2">📊 Статистика</h3>
            <p className="text-sm text-white/70">Мировой рейтинг, форма, карты, K/D, ADR, impact, clutch, opening kills</p>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <h3 className="font-bold text-blue-400 mb-2">🤖 Модель</h3>
            <p className="text-sm text-white/70">Настраиваемые веса факторов, сигмоидальная конвертация, коррекция по формату</p>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <h3 className="font-bold text-purple-400 mb-2">💡 Объяснение</h3>
            <p className="text-sm text-white/70">Каждый прогноз сопровождается понятным текстовым объяснением и рисками</p>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <h3 className="font-bold text-orange-400 mb-2">📡 Источники</h3>
            <p className="text-sm text-white/70">HLTV, Liquipedia, BO3.gg — данные с указанием уровня полноты</p>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gradient-blue">📋 Факторы прогноза</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
            <span className="text-white/80">Общая сила команды</span>
            <Badge variant="success">20%</Badge>
          </div>
          <div className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
            <span className="text-white/80">Карты и veto</span>
            <Badge variant="success">20%</Badge>
          </div>
          <div className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
            <span className="text-white/80">Текущая форма</span>
            <Badge variant="info">15%</Badge>
          </div>
          <div className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
            <span className="text-white/80">Индивидуальная форма игроков</span>
            <Badge variant="info">15%</Badge>
          </div>
          <div className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
            <span className="text-white/80">Контекст матча</span>
            <Badge variant="warning">13%</Badge>
          </div>
          <div className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
            <span className="text-white/80">Рыночные данные</span>
            <Badge variant="warning">10%</Badge>
          </div>
          <div className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg">
            <span className="text-white/80">История личных встреч</span>
            <Badge variant="default">7%</Badge>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gradient">📡 Источники данных</h2>
        <div className="space-y-3">
          <a href="https://www.hltv.org" target="_blank" rel="noopener noreferrer" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="font-bold text-blue-400">HLTV.org</div>
            <div className="text-sm text-white/60">Основной источник статистики команд и игроков</div>
          </a>
          <a href="https://liquipedia.net/counterstrike" target="_blank" rel="noopener noreferrer" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="font-bold text-blue-400">Liquipedia</div>
            <div className="text-sm text-white/60">Данные о составах, турнирах и результатах</div>
          </a>
          <a href="https://bo3.gg" target="_blank" rel="noopener noreferrer" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="font-bold text-blue-400">BO3.gg</div>
            <div className="text-sm text-white/60">Дополнительная статистика и аналитика</div>
          </a>
        </div>
      </div>

      <div className="glass rounded-xl p-6 border border-yellow-500/20">
        <h2 className="text-xl font-bold mb-4 text-yellow-400">⚠️ Disclaimer</h2>
        <p className="text-sm text-yellow-400/80">
          Прогнозы на сайте являются аналитической оценкой на основе доступной статистики и открытых данных. 
          Они не гарантируют исход матча и не являются финансовой или букмекерской рекомендацией.
        </p>
        <p className="text-sm text-yellow-400/80 mt-3">
          В текущей MVP-версии используются mock-данные (тестовые), которые не отражают реальную статистику команд. 
          В будущем планируется интеграция с реальными источниками через легальные API.
        </p>
      </div>

      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gradient">🔗 Навигация</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Link href="/" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-center text-sm text-white/80 hover:text-white">
            🏠 Главная
          </Link>
          <Link href="/matches" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-center text-sm text-white/80 hover:text-white">
            🎮 Матчи
          </Link>
          <Link href="/teams" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-center text-sm text-white/80 hover:text-white">
            👥 Команды
          </Link>
          <Link href="/players" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-center text-sm text-white/80 hover:text-white">
            👤 Игроки
          </Link>
          <Link href="/rankings" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-center text-sm text-white/80 hover:text-white">
            🏆 Рейтинги
          </Link>
          <Link href="/analytics" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-center text-sm text-white/80 hover:text-white">
            📊 Аналитика
          </Link>
          <Link href="/admin" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-center text-sm text-white/80 hover:text-white">
            ⚙️ Админ
          </Link>
          <Link href="/settings/model" className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-center text-sm text-white/80 hover:text-white">
            ⚖️ Веса модели
          </Link>
        </div>
      </div>
    </div>
  );
}
