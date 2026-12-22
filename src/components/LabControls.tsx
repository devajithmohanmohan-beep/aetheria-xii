import React from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { SubjectMeta } from '../data/syllabus';
import { BaseFilter, LabConfig, MathSurfaceId, MoleculeId, PhysicsMode } from '../three/types';
import { MOLECULE_INFO } from '../three/ChemistryLab';
import { SURFACE_INFO } from '../three/MathLab';

interface LabControlsProps {
  subject: SubjectMeta;
  config: LabConfig;
  drawerOpen: boolean;
  onChange: (next: LabConfig) => void;
  onResetCamera: () => void;
}

export const LabControls: React.FC<LabControlsProps> = ({
  subject,
  config,
  drawerOpen,
  onChange,
  onResetCamera,
}) => {
  const togglePause = () => onChange({ ...config, paused: !config.paused });

  return (
    <div
      className={`lab-controls ${drawerOpen ? 'with-drawer' : ''}`}
      style={
        {
          '--subject-accent': subject.accent,
          '--subject-soft': subject.accentSoft,
          '--subject-glow': subject.glow,
        } as React.CSSProperties
      }
    >
      <div className="controls-top">
        <div className="mode-tabs">
          {subject.id === 'physics' &&
            (
              [
                ['emwave', 'EM Wave'],
                ['lorentz', 'Lorentz Helix'],
                ['bohr', 'Bohr Atom'],
              ] as [PhysicsMode, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                className={`mode-tab ${config.physics.mode === id ? 'active' : ''}`}
                onClick={() => onChange({ ...config, physics: { ...config.physics, mode: id } })}
              >
                {label}
              </button>
            ))}

          {subject.id === 'chemistry' &&
            (['CH4', 'H2O', 'NH3', 'SF6', 'C6H6', 'CO2'] as MoleculeId[]).map((mol) => (
              <button
                key={mol}
                className={`mode-tab ${config.chemistry.molecule === mol ? 'active' : ''}`}
                onClick={() => onChange({ ...config, chemistry: { ...config.chemistry, molecule: mol } })}
              >
                {mol}
              </button>
            ))}

          {subject.id === 'mathematics' &&
            (['sinc', 'saddle', 'gaussian', 'torusknot'] as MathSurfaceId[]).map((surf) => (
              <button
                key={surf}
                className={`mode-tab ${config.mathematics.surface === surf ? 'active' : ''}`}
                onClick={() => onChange({ ...config, mathematics: { ...config.mathematics, surface: surf } })}
              >
                {SURFACE_INFO[surf].label}
              </button>
            ))}

          {subject.id === 'biology' &&
            (
              [
                ['all', 'All Bases'],
                ['AT', 'A–T (2 H-bonds)'],
                ['GC', 'G–C (3 H-bonds)'],
              ] as [BaseFilter, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                className={`mode-tab ${config.biology.baseFilter === id ? 'active' : ''}`}
                onClick={() => onChange({ ...config, biology: { ...config.biology, baseFilter: id } })}
              >
                {label}
              </button>
            ))}
        </div>

        <div className="controls-actions">
          <button className="icon-btn" onClick={togglePause} title={config.paused ? 'Resume' : 'Pause'}>
            {config.paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <button className="icon-btn" onClick={onResetCamera} title="Reset Camera">
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Subject-specific interactive sliders */}
      <div className="sliders-grid">
        {subject.id === 'physics' && config.physics.mode === 'emwave' && (
          <>
            <label className="slider-item">
              <span className="slider-label">
                Frequency <strong>{config.physics.frequency.toFixed(1)}×</strong>
              </span>
              <input
                type="range"
                min="0.6"
                max="2.8"
                step="0.1"
                value={config.physics.frequency}
                onChange={(e) =>
                  onChange({ ...config, physics: { ...config.physics, frequency: parseFloat(e.target.value) } })
                }
              />
            </label>
            <label className="slider-item">
              <span className="slider-label">
                Amplitude <strong>{config.physics.amplitude.toFixed(1)}</strong>
              </span>
              <input
                type="range"
                min="0.6"
                max="2.4"
                step="0.1"
                value={config.physics.amplitude}
                onChange={(e) =>
                  onChange({ ...config, physics: { ...config.physics, amplitude: parseFloat(e.target.value) } })
                }
              />
            </label>
            <label className="slider-item">
              <span className="slider-label">
                Speed <strong>{config.physics.speed.toFixed(1)}×</strong>
              </span>
              <input
                type="range"
                min="0.2"
                max="2.2"
                step="0.1"
                value={config.physics.speed}
                onChange={(e) =>
                  onChange({ ...config, physics: { ...config.physics, speed: parseFloat(e.target.value) } })
                }
              />
            </label>
          </>
        )}

        {subject.id === 'physics' && config.physics.mode === 'lorentz' && (
          <>
            <label className="slider-item">
              <span className="slider-label">
                B-Field <strong>{config.physics.magneticField.toFixed(1)} T</strong>
              </span>
              <input
                type="range"
                min="0.6"
                max="2.4"
                step="0.1"
                value={config.physics.magneticField}
                onChange={(e) =>
                  onChange({ ...config, physics: { ...config.physics, magneticField: parseFloat(e.target.value) } })
                }
              />
            </label>
            <label className="slider-item">
              <span className="slider-label">
                Pitch Angle θ <strong>{config.physics.pitchAngle}°</strong>
              </span>
              <input
                type="range"
                min="15"
                max="85"
                step="1"
                value={config.physics.pitchAngle}
                onChange={(e) =>
                  onChange({ ...config, physics: { ...config.physics, pitchAngle: parseFloat(e.target.value) } })
                }
              />
            </label>
            <label className="slider-item">
              <span className="slider-label">
                Velocity <strong>{config.physics.speed.toFixed(1)}×</strong>
              </span>
              <input
                type="range"
                min="0.3"
                max="2.2"
                step="0.1"
                value={config.physics.speed}
                onChange={(e) =>
                  onChange({ ...config, physics: { ...config.physics, speed: parseFloat(e.target.value) } })
                }
              />
            </label>
          </>
        )}

        {subject.id === 'physics' && config.physics.mode === 'bohr' && (
          <label className="slider-item">
            <span className="slider-label">
              Orbital Tempo <strong>{config.physics.speed.toFixed(1)}×</strong>
            </span>
            <input
              type="range"
              min="0.2"
              max="2.5"
              step="0.1"
              value={config.physics.speed}
              onChange={(e) =>
                onChange({ ...config, physics: { ...config.physics, speed: parseFloat(e.target.value) } })
              }
            />
          </label>
        )}

        {subject.id === 'chemistry' && (
          <>
            <label className="slider-item">
              <span className="slider-label">
                Spin Rate <strong>{config.chemistry.rotateSpeed.toFixed(1)}×</strong>
              </span>
              <input
                type="range"
                min="0"
                max="2.2"
                step="0.1"
                value={config.chemistry.rotateSpeed}
                onChange={(e) =>
                  onChange({ ...config, chemistry: { ...config.chemistry, rotateSpeed: parseFloat(e.target.value) } })
                }
              />
            </label>
            <label className="slider-item">
              <span className="slider-label">
                Bond Scale <strong>{config.chemistry.bondScale.toFixed(2)}×</strong>
              </span>
              <input
                type="range"
                min="0.8"
                max="1.35"
                step="0.05"
                value={config.chemistry.bondScale}
                onChange={(e) =>
                  onChange({ ...config, chemistry: { ...config.chemistry, bondScale: parseFloat(e.target.value) } })
                }
              />
            </label>
          </>
        )}

        {subject.id === 'mathematics' && (
          <>
            <label className="slider-item">
              <span className="slider-label">
                Frequency / k <strong>{config.mathematics.frequency.toFixed(1)}</strong>
              </span>
              <input
                type="range"
                min="0.6"
                max="2.6"
                step="0.1"
                value={config.mathematics.frequency}
                onChange={(e) =>
                  onChange({ ...config, mathematics: { ...config.mathematics, frequency: parseFloat(e.target.value) } })
                }
              />
            </label>
            <label className="slider-item">
              <span className="slider-label">
                Amplitude <strong>{config.mathematics.amplitude.toFixed(2)}</strong>
              </span>
              <input
                type="range"
                min="0.4"
                max="2.2"
                step="0.05"
                value={config.mathematics.amplitude}
                onChange={(e) =>
                  onChange({ ...config, mathematics: { ...config.mathematics, amplitude: parseFloat(e.target.value) } })
                }
              />
            </label>
          </>
        )}

        {subject.id === 'biology' && (
          <>
            <label className="slider-item">
              <span className="slider-label">
                Helix Twist <strong>{config.biology.twistRate.toFixed(1)}×</strong>
              </span>
              <input
                type="range"
                min="0.3"
                max="1.8"
                step="0.1"
                value={config.biology.twistRate}
                onChange={(e) =>
                  onChange({ ...config, biology: { ...config.biology, twistRate: parseFloat(e.target.value) } })
                }
              />
            </label>
            <label className="slider-item">
              <span className="slider-label">
                Unwind Fork <strong>{Math.round(config.biology.unwind * 100)}%</strong>
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={config.biology.unwind}
                onChange={(e) =>
                  onChange({ ...config, biology: { ...config.biology, unwind: parseFloat(e.target.value) } })
                }
              />
            </label>
            <label className="slider-item">
              <span className="slider-label">
                Bio Pulse <strong>{config.biology.pulse.toFixed(1)}×</strong>
              </span>
              <input
                type="range"
                min="0.4"
                max="2.0"
                step="0.1"
                value={config.biology.pulse}
                onChange={(e) =>
                  onChange({ ...config, biology: { ...config.biology, pulse: parseFloat(e.target.value) } })
                }
              />
            </label>
          </>
        )}
      </div>

      {/* Live readout & toggles */}
      <div className="controls-readout">
        {subject.id === 'physics' && (
          <span>
            {config.physics.mode === 'emwave' && 'E(y) ⊥ B(z) ⊥ k(x)  ·  c = E₀ / B₀'}
            {config.physics.mode === 'lorentz' && 'F = q(v × B)  ·  r = mv sinθ / qB'}
            {config.physics.mode === 'bohr' && 'E_n = −13.6 / n² eV  ·  Photon jump ΔE = hν'}
          </span>
        )}
        {subject.id === 'chemistry' && (
          <>
            <span>
              {MOLECULE_INFO[config.chemistry.molecule].geometry} · {MOLECULE_INFO[config.chemistry.molecule].angle} ·{' '}
              {MOLECULE_INFO[config.chemistry.molecule].hyb}
            </span>
            <button
              className={`toggle-chip ${config.chemistry.showClouds ? 'active' : ''}`}
              onClick={() =>
                onChange({ ...config, chemistry: { ...config.chemistry, showClouds: !config.chemistry.showClouds } })
              }
            >
              Electron Clouds
            </button>
          </>
        )}
        {subject.id === 'mathematics' && (
          <>
            <span>{SURFACE_INFO[config.mathematics.surface].eq}</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className={`toggle-chip ${config.mathematics.wireframe ? 'active' : ''}`}
                onClick={() =>
                  onChange({
                    ...config,
                    mathematics: { ...config.mathematics, wireframe: !config.mathematics.wireframe },
                  })
                }
              >
                Wireframe
              </button>
              <button
                className={`toggle-chip ${config.mathematics.showAxes ? 'active' : ''}`}
                onClick={() =>
                  onChange({
                    ...config,
                    mathematics: { ...config.mathematics, showAxes: !config.mathematics.showAxes },
                  })
                }
              >
                Axes
              </button>
            </div>
          </>
        )}
        {subject.id === 'biology' && (
          <span>B-DNA · A=T (Emerald/Gold) · G≡C (Cyan/Rose) · Helicase Fork</span>
        )}
      </div>
    </div>
  );
};
