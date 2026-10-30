import { applications } from '../data/applications';
import { useTheme } from '../hooks/useTheme';

export default function Dashboard() {
  const { theme } = useTheme();
  
  const totalApps = applications.length;
  const completed = applications.filter(a => a.migrationStatus === 'completed').length;
  const inProgress = applications.filter(a => a.migrationStatus === 'in_progress').length;
  const blocked = applications.filter(a => a.migrationStatus === 'blocked').length;
  const planned = applications.filter(a => a.migrationStatus === 'planned' || a.migrationStatus === 'not_started').length;
  const avgProgress = Math.round(applications.reduce((acc, a) => acc + a.migrationProgress, 0) / totalApps);

  const criticalApps = applications.filter(a => a.criticality === 'high');
  const helmIssues = applications.filter(a => a.helmChart.status !== 'valid');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: theme.textPrimary, marginBottom: '4px' }}>Tableau de bord</h1>
          <p style={{ color: theme.textSecondary, fontSize: '14px' }}>Vue d'ensemble de la migration des socles</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '8px 16px' }}>
          <div style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%' }}></div>
          <span style={{ fontSize: '14px', color: '#15803d', fontWeight: '500' }}>Monitoring actif</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '20px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '14px', color: theme.textSecondary, marginBottom: '4px' }}>Total Applications</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: theme.textPrimary, marginTop: '4px' }}>{totalApps}</p>
            </div>
            <div style={{ width: '48px', height: '48px', background: '#eff6ff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-cubes" style={{ color: '#3b82f6', fontSize: '20px' }}></i>
            </div>
          </div>
        </div>

        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '20px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '14px', color: theme.textSecondary, marginBottom: '4px' }}>Terminées</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: theme.statusSuccess, marginTop: '4px' }}>{completed}</p>
            </div>
            <div style={{ width: '48px', height: '48px', background: '#f0fdf4', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-check-circle" style={{ color: '#22c55e', fontSize: '20px' }}></i>
            </div>
          </div>
        </div>

        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '20px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '14px', color: theme.textSecondary, marginBottom: '4px' }}>En cours</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: theme.statusInfo, marginTop: '4px' }}>{inProgress}</p>
            </div>
            <div style={{ width: '48px', height: '48px', background: '#eff6ff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-spinner" style={{ color: '#3b82f6', fontSize: '20px' }}></i>
            </div>
          </div>
        </div>

        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '20px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '14px', color: theme.textSecondary, marginBottom: '4px' }}>Bloquées</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: theme.statusError, marginTop: '4px' }}>{blocked}</p>
            </div>
            <div style={{ width: '48px', height: '48px', background: '#fef2f2', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-exclamation-triangle" style={{ color: '#ef4444', fontSize: '20px' }}></i>
            </div>
          </div>
        </div>

        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '20px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '14px', color: theme.textSecondary, marginBottom: '4px' }}>Planifiées</p>
              <p style={{ fontSize: '30px', fontWeight: 'bold', color: theme.statusWarning, marginTop: '4px' }}>{planned}</p>
            </div>
            <div style={{ width: '48px', height: '48px', background: '#fffbeb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-calendar" style={{ color: '#f59e0b', fontSize: '20px' }}></i>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '24px', boxShadow: theme.shadow }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: theme.textPrimary }}>Progression globale</h2>
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: theme.primary }}>{avgProgress}%</span>
        </div>
        <div style={{ width: '100%', background: theme.bgTertiary, borderRadius: '9999px', height: '16px', overflow: 'hidden' }}>
          <div
            style={{ height: '100%', borderRadius: '9999px', background: 'linear-gradient(to right, #6366f1, #8b5cf6)', transition: 'width 1s', width: `${avgProgress}%` }}
          ></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px', color: theme.textSecondary }}>
          <span>0%</span>
          <span>Objectif : 100% migration vers OCP 4.14</span>
          <span>100%</span>
        </div>
      </div>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        {/* Critical Apps */}
        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '24px', boxShadow: theme.shadow }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: theme.textPrimary, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <i className="fas fa-shield-alt" style={{ color: '#ef4444' }}></i>
            Applications critiques
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {criticalApps.map(app => (
              <div key={app.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: theme.bgTertiary, borderRadius: '8px' }}>
                <div>
                  <p style={{ fontWeight: '500', color: theme.textPrimary }}>{app.name}</p>
                  <p style={{ fontSize: '12px', color: theme.textSecondary }}>{app.team}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '80px', background: theme.border, borderRadius: '9999px', height: '8px' }}>
                    <div
                      style={{
                        height: '8px',
                        borderRadius: '9999px',
                        background: app.migrationProgress === 100 ? theme.statusSuccess : app.migrationStatus === 'blocked' ? theme.statusError : theme.statusInfo,
                        width: `${app.migrationProgress}%`
                      }}
                    ></div>
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: '500', color: theme.textPrimary }}>{app.migrationProgress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Helm Issues */}
        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '24px', boxShadow: theme.shadow }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: theme.textPrimary, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <i className="fas fa-exclamation-circle" style={{ color: '#f59e0b' }}></i>
            Alertes Charts Helm
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {helmIssues.map(app => (
              <div key={app.id} style={{ padding: '12px', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <p style={{ fontWeight: '500', color: theme.textPrimary }}>{app.name}</p>
                  <span style={{
                    fontSize: '12px',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontWeight: '500',
                    background: app.helmChart.status === 'missing_resources' ? '#fef3c7' : app.helmChart.status === 'outdated' ? '#fed7aa' : '#fecaca',
                    color: app.helmChart.status === 'missing_resources' ? '#92400e' : app.helmChart.status === 'outdated' ? '#9a3412' : '#991b1b'
                  }}>
                    {app.helmChart.status === 'missing_resources' ? 'Ressources manquantes' :
                     app.helmChart.status === 'outdated' ? 'Obsolète' : 'Erreur'}
                  </span>
                </div>
                <p style={{ fontSize: '12px', color: theme.textSecondary, marginTop: '4px' }}>
                  {app.helmChart.resources.filter(r => r.status !== 'present').map(r => r.name).join(', ')}
                </p>
              </div>
            ))}
            {helmIssues.length === 0 && (
              <p style={{ color: theme.textSecondary, textAlign: 'center', padding: '16px' }}>Tous les charts Helm sont valides ✅</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '24px', boxShadow: theme.shadow }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600', color: theme.textPrimary, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <i className="fas fa-history" style={{ color: theme.primary }}></i>
          Activité récente
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {applications
            .flatMap(app => app.history.map(h => ({ ...h, appName: app.name })))
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 8)
            .map((event, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px', transition: 'background 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.background = theme.bgTertiary}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: event.environment === 'prod' ? '#ef4444' :
                             event.environment === 'preprod' ? '#a855f7' :
                             event.environment === 'staging' ? '#f59e0b' : '#3b82f6'
                }}></div>
                <div style={{ flex: '1' }}>
                  <span style={{ fontWeight: '500', color: theme.textPrimary, fontSize: '14px' }}>{event.appName}</span>
                  <span style={{ color: theme.textSecondary, fontSize: '14px', marginLeft: '8px' }}>— {event.event}</span>
                </div>
                <span style={{ fontSize: '12px', color: theme.textTertiary }}>{event.date}</span>
                <span style={{
                  fontSize: '12px',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  background: event.environment === 'prod' ? '#fef2f2' :
                             event.environment === 'preprod' ? '#faf5ff' :
                             event.environment === 'staging' ? '#fffbeb' : '#eff6ff',
                  color: event.environment === 'prod' ? '#991b1b' :
                         event.environment === 'preprod' ? '#7e22ce' :
                         event.environment === 'staging' ? '#92400e' : '#1e40af'
                }}>{event.environment}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
