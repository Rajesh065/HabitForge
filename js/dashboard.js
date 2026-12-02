/**
 * HabitForge AI — Dashboard
 */

let weeklyChart = null;

function refreshDashboard() {
  const habits = Store.getHabits();
  const journal = Store.getJournal();
  const today = new Date().toISOString().split('T')[0];

  // Stats
  const overallStreak = Store.getOverallStreak();
  const doneToday = habits.filter(h => Store.isCompleted(h.id, today)).length;
  const totalHabits = habits.length;
  const avgMood = Utils.avgMood(journal.slice(0, 7));

  const elStreak = document.getElementById('currentStreak');
  const elHabits = document.getElementById('habitsToday');
  const elMood = document.getElementById('moodScore');
  const elSidebar = document.getElementById('sidebarStreak');

  if (elStreak) elStreak.textContent = overallStreak + ' days';
  if (elHabits) elHabits.textContent = `${doneToday} / ${totalHabits}`;
  if (elMood) elMood.textContent = avgMood || '—';
  if (elSidebar) elSidebar.textContent = overallStreak;

  // Today's habits list
  const list = document.getElementById('todayHabits');
  if (list) {
    if (!habits.length) {
      list.innerHTML = '<div class="empty-state"><p>No habits yet. Add some!</p></div>';
    } else {
      list.innerHTML = habits.map(h => {
        const done = Store.isCompleted(h.id, today);
        const streak = Store.getStreak(h.id);
        return `
          <div class="habit-item">
            <button class="habit-check ${done ? 'done' : ''}" data-id="${h.id}" aria-label="Toggle ${h.name}"></button>
            <div class="habit-info">
              <div class="habit-name">${h.icon || ''} ${h.name}</div>
              <div class="habit-meta">${h.category}</div>
            </div>
            <span class="habit-streak">${streak}🔥</span>
          </div>
        `;
      }).join('');

      list.querySelectorAll('.habit-check').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          const nowDone = Store.toggleCompletion(id);
          btn.classList.toggle('done', nowDone);
          Utils.showToast(nowDone ? 'Habit completed! 🔥' : 'Marked incomplete');
          refreshDashboard();
        });
      });
    }
  }

  // Recent journal
  const journalEl = document.getElementById('recentJournal');
  if (journalEl) {
    const recent = journal.slice(0, 3);
    if (!recent.length) {
      journalEl.innerHTML = '<p class="text-muted">No journal entries yet.</p>';
    } else {
      journalEl.innerHTML = recent.map(j => `
        <div class="journal-entry">
          <div class="journal-date">${Utils.moodEmoji(j.mood)} ${Utils.formatRelative(j.date)} · Energy ${j.energy}/10</div>
          <div class="journal-text">${j.text}</div>
        </div>
      `).join('');
    }
  }

  // Insights
  const insightsEl = document.getElementById('insightsList');
  if (insightsEl) {
    const insights = [];
    if (overallStreak >= 7) {
      insights.push({ type: 'success', title: 'Streak Momentum', text: `You're on a ${overallStreak}-day streak! Consistency is compounding.` });
    }
    if (doneToday === totalHabits && totalHabits > 0) {
      insights.push({ type: 'success', title: 'Perfect Day', text: 'All habits completed today. Outstanding discipline!' });
    } else if (doneToday / (totalHabits || 1) < 0.5) {
      insights.push({ type: 'warning', title: 'Gentle Nudge', text: 'Less than half of today\'s habits are done. Start with the easiest one.' });
    }
    const lowMood = journal.filter(j => j.mood <= 4).length;
    if (lowMood >= 2) {
      insights.push({ type: 'warning', title: 'Mood Check', text: 'Recent entries show lower mood. Consider a short walk or breathing exercise.' });
    }
    if (insights.length === 0) {
      insights.push({ type: '', title: 'Keep Going', text: 'Track a few more days to unlock deeper personalized insights.' });
    }
    insightsEl.innerHTML = insights.slice(0, 3).map(i => `
      <div class="insight-item ${i.type}">
        <div class="insight-title">${i.title}</div>
        <div class="insight-text">${i.text}</div>
      </div>
    `).join('');
  }

  renderWeeklyChart(habits);
}

function renderWeeklyChart(habits) {
  const canvas = document.getElementById('weeklyChart');
  if (!canvas) return;

  const labels = [];
  const values = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    labels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
    const completed = habits.filter(h => Store.isCompleted(h.id, key)).length;
    values.push(habits.length ? Math.round((completed / habits.length) * 100) : 0);
  }

  if (weeklyChart) weeklyChart.destroy();

  weeklyChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Completion %',
        data: values,
        backgroundColor: 'rgba(34, 197, 94, 0.7)',
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#64748b' } },
        y: {
          min: 0, max: 100,
          grid: { color: 'rgba(100,116,139,0.15)' },
          ticks: { color: '#64748b', callback: v => v + '%' }
        }
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', refreshDashboard);
