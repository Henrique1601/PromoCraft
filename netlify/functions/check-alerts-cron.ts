export default async function handler() {
  const siteUrl = process.env.URL || 'https://promocraft.netlify.app';
  try {
    const res = await fetch(`${siteUrl}/api/alerts/check`, {
      method: 'POST',
    });
    const data = await res.json();
    console.log('Cron check-alerts-cron executado:', data);
  } catch (error) {
    console.error('Erro no cron check-alerts-cron:', error);
  }
}

export const config = {
  schedule: '0 */6 * * *', // A cada 6 horas
};
