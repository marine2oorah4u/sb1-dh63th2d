export function applyThemeToSection(colors: any) {
  return {
    section: `${colors.background} ${colors.text} py-20`,
    heading: `text-4xl font-bold ${colors.text}`,
    subheading: `text-lg ${colors.textSecondary} leading-relaxed`,
    card: `${colors.surface} rounded-xl p-6 shadow-sm ${colors.border} border`,
    cardTitle: `font-semibold ${colors.text} mb-3`,
    cardText: `${colors.textSecondary} text-sm`,
    button: `px-6 py-3 ${colors.primary} text-white font-semibold rounded-lg hover:${colors.primaryHover} transition`,
    buttonOutline: `px-6 py-3 ${colors.background} ${colors.accent} font-semibold rounded-lg border-2 ${colors.border} hover:${colors.surfaceHover} transition`,
  };
}
