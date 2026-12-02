/**
 * HabitForge AI — Utilities
 */

const Utils = {
  formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  },

  formatRelative(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    const now = new Date();
    const diff = Math.floor((now - d) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    return this.formatDate(dateStr);
  },

  showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  },

  moodEmoji(score) {
    if (score >= 8) return '😄';
    if (score >= 6) return '😊';
    if (score >= 4) return '🙂';
    if (score >= 2) return '😐';
    return '😞';
  },

  avgMood(journal) {
    if (!journal.length) return 0;
    const sum = journal.reduce((s, j) => s + (j.mood || 5), 0);
    return (sum / journal.length).toFixed(1);
  }
};
