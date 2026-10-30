import { useState, useEffect } from 'react';
import { applications, Environment } from '../data/applications';
import { useTheme } from '../hooks/useTheme';

export default function EnvironmentMonitor() {
  const { theme } = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedEnv, setSelectedEnv] = useState<Environment | 'all'>('all');

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const environments: Environment[] = ['dev', 'staging', 'preprod', 'prod'];

  const envConfig: Record<Environment, { label: string; color: string; icon: string }> = {
    dev: { label: 'DEV', color: '#3b82f6', icon: 'fa-flask' },
    staging: { label: 'STAGING', color: '#f59e0b', icon: 'fa-vial' },
    preprod: { label: 'PREPROD', color: '#a855f7', icon: 'fa-clipboard-check' },
    prod: { label: 'PROD', color: '#ef4444', icon: 'fa-globe' },
  };

  const getDeploymentsForEnv = (env: Environment) => {
    return applications.flatMap(app =>
      app.deployments
        .filter(d => d.environment === env)
        .map(d => ({ ...d, appName: app.name, team: app.team, migrationStatus: app.migrationStatus }))
    );
  };

  const allDeployments = selectedEnv === 'all'
    ? environments.flatMap(env => getDeploymentsForEnv(env).map(d => ({ ...d, env })))
    : getDeploymentsForEnv(selectedEnv).map(d => ({ ...d, env: selectedEnv }));

  const totalPods = allDeployments.reduce((acc, d) => acc + d.pods.length, 0);
  const healthyPods = allDeployments.reduce((acc, d) => acc + d.pods.filter(p => p.status === 'running').length, 0);
  const failedApps = allDeployments.filter(d => d.status === 'failed').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: theme.textPrimary, marginBottom: '4px' }}>Monitoring Environnements</h1>
          <p style={{ color: theme.textSecondary, fontSize: '14px' }}>État en temps réel des déploiements</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '14px', fontFamily: 'monospace', color: theme.textPrimary }}>{currentTime.toLocaleTimeString('fr-FR')}</p>
            <p style={{ fontSize: '12px', color: theme.textSecondary }}>{currentTime.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '8px 12px' }}>
            <div style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%' }}></div>
            <span style={{ fontSize: '12px', color: '#15803d', fontWeight: '500' }}>LIVE</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '16px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: '#eff6ff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-server" style={{ color: '#3b82f6' }}></i>
            </div>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: theme.textPrimary }}>{allDeployments.length}</p>
              <p style={{ fontSize: '12px', color: theme.textSecondary }}>Déploiements actifs</p>
            </div>
          </div>
        </div>
        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '16px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: '#f0fdf4', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-check" style={{ color: '#22c55e' }}></i>
            </div>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: theme.statusSuccess }}>{healthyPods}/{totalPods}</p>
              <p style={{ fontSize: '12px', color: theme.textSecondary }}>Pods sains</p>
            </div>
          </div>
        </div>
        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '16px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: '#fef2f2', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-times" style={{ color: '#ef4444' }}></i>
            </div>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: theme.statusError }}>{failedApps}</p>
              <p style={{ fontSize: '12px', color: theme.textSecondary }}>Déploiements en échec</p>
            </div>
          </div>
        </div>
        <div style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, padding: '16px', boxShadow: theme.shadow }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: '#eff6ff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fas fa-percentage" style={{ color: '#6366f1' }}></i>
            </div>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: theme.primary }}>{totalPods > 0 ? Math.round((healthyPods / totalPods) * 100) : 0}%</p>
              <p style={{ fontSize: '12px', color: theme.textSecondary }}>Disponibilité</p>
            </div>
          </div>
        </div>
      </div>

      {/* Environment Filter */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setSelectedEnv('all')}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            background: selectedEnv === 'all' ? theme.primary : theme.bgSecondary,
            color: selectedEnv === 'all' ? 'white' : theme.textPrimary,
            cursor: 'pointer',
            fontWeight: '500',
            fontSize: '14px',
            boxShadow: selectedEnv === 'all' ? theme.shadow : 'none'
          }}
        >
          Tous
        </button>
        {environments.map(env => {
          const config = envConfig[env];
          const deployments = getDeploymentsForEnv(env);
          const hasFailed = deployments.some(d => d.status === 'failed');
          return (
            <button
              key={env}
              onClick={() => setSelectedEnv(env)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                background: selectedEnv === env ? config.color : theme.bgSecondary,
                color: selectedEnv === env ? 'white' : theme.textPrimary,
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: selectedEnv === env ? theme.shadow : 'none'
              }}
            >
              <i className={`fas ${config.icon}`}></i>
              {config.label}
              {hasFailed && <span style={{ width: '8px', height: '8px', background: 'white', borderRadius: '50%' }}></span>}
              <span style={{ fontSize: '12px', opacity: '0.7' }}>({deployments.length})</span>
            </button>
          );
        })}
      </div>

      {/* Environment Cards */}
      {(selectedEnv === 'all' ? environments : [selectedEnv]).map(env => {
        const config = envConfig[env];
        const deployments = getDeploymentsForEnv(env);
        if (deployments.length === 0) return null;

        return (
          <div key={env} style={{ background: theme.bgSecondary, borderRadius: '12px', border: `1px solid ${theme.border}`, boxShadow: theme.shadow, overflow: 'hidden' }}>
            <div style={{ padding: '12px 24px', background: `${config.color}10`, borderBottom: `1px solid ${config.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <i className={`fas ${config.icon}`} style={{ color: config.color }}></i>
                <h3 style={{ fontWeight: 'bold', color: config.color }}>{config.label}</h3>
                <span style={{ fontSize: '14px', color: theme.textSecondary }}>{deployments.length} application(s)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {deployments.every(d => d.status === 'running') ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: theme.statusSuccess }}>
                    <div style={{ width: '8px', height: '8px', background: theme.statusSuccess, borderRadius: '50%' }}></div>
                    Tous opérationnels
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: theme.statusError }}>
                    <div style={{ width: '8px', height: '8px', background: theme.statusError, borderRadius: '50%' }}></div>
                    Incident détecté
                  </span>
                )}
              </div>
            </div>
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {deployments.map(deploy => (
                <div key={deploy.appName} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px',
                  borderRadius: '8px',
                  border: `1px solid ${deploy.status === 'failed' ? '#fecaca' : theme.border}`,
                  background: deploy.status === 'failed' ? '#fef2f2' : deploy.status === 'deploying' ? '#eff6ff' : theme.bgTertiary
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '18px' }}>
                      {deploy.status === 'running' ? '🟢' : deploy.status === 'failed' ? '🔴' : deploy.status === 'deploying' ? '🔄' : '🟡'}
                    </span>
                    <div>
                      <p style={{ fontWeight: '500', color: theme.textPrimary, fontSize: '14px' }}>{deploy.appName}</p>
                      <p style={{ fontSize: '12px', color: theme.textSecondary }}>v{deploy.version} • {deploy.team}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '12px', color: theme.textSecondary }}>
                        {deploy.pods.filter(p => p.status === 'running').length}/{deploy.pods.length} pods
                      </p>
                      <p style={{ fontSize: '12px', color: theme.textTertiary }}>
                        {new Date(deploy.lastDeployed).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <div style={{
                      width: '64px',
                      height: '6px',
                      borderRadius: '3px',
                      overflow: 'hidden',
                      background: deploy.status === 'failed' ? '#fecaca' : theme.border
                    }}>
                      <div
                        style={{
                          height: '100%',
                          borderRadius: '3px',
                          background: deploy.status === 'running' ? theme.statusSuccess : deploy.status === 'failed' ? theme.statusError : theme.statusWarning,
                          width: `${(deploy.pods.filter(p => p.status === 'running').length / deploy.pods.length) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
