// config.js — Edit this file to customise
const CONFIG = {
  name: 'Content Repurpose',
  tagline: 'One post. Five formats.',

  formats: {
    thread: { label: 'Twitter / X Thread', icon: '𝕏', enabled: true },
    linkedin: { label: 'LinkedIn Post', icon: 'in', enabled: true },
    podcast: { label: 'Podcast Show Notes', icon: '🎙', enabled: true },
    reengagement: { label: 'Re-engagement Email', icon: '✉', enabled: true },
    summary: { label: 'Key Takeaway Summary', icon: '◈', enabled: true }
  },

  ai: {
    model: 'claude-sonnet-4-6',
    maxTokens: 4000
  }
};

if (typeof module !== 'undefined') module.exports = { CONFIG };
