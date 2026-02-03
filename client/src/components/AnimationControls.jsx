import { useState, useEffect } from 'react';
import './AnimationControls.css';

export default function AnimationControls({ animations, currentAnimation, onAnimationChange, isPlaying, onPlayPause, animationNameMap = {} }) {
    const [animationNames, setAnimationNames] = useState([]);

    useEffect(() => {
        if (animations) {
            // Only show animations that are in the mapping
            const allNames = Object.keys(animations);
            const filteredNames = allNames.filter(name => Object.prototype.hasOwnProperty.call(animationNameMap, name));
            setAnimationNames(filteredNames);
        }
    }, [animations, animationNameMap]);

    // Get display name for animation
    const getDisplayName = (name) => {
        return animationNameMap[name] || name;
    };

    return (
        <div className="animation-controls">
            <div className="controls-header">
                <h2>Animation Controls</h2>
                <button
                    className={`play-pause-btn ${isPlaying ? 'playing' : 'paused'}`}
                    onClick={onPlayPause}
                >
                    {isPlaying ? '⏸ Pause' : '▶ Play'}
                </button>
            </div>

            <div className="animation-list">
                {animationNames.length > 0 ? (
                    <>
                        <p className="list-label">Available Animations ({animationNames.length})</p>
                        {animationNames.map((name) => (
                            <button
                                key={name}
                                className={`animation-btn ${currentAnimation === name ? 'active' : ''}`}
                                onClick={() => onAnimationChange(name)}
                            >
                                <span className="animation-icon">🎬</span>
                                <span className="animation-name">{getDisplayName(name)}</span>
                                {currentAnimation === name && <span className="playing-indicator">●</span>}
                            </button>
                        ))}
                    </>
                ) : (
                    <p className="no-animations">No animations found in this model</p>
                )}
            </div>
        </div>
    );
}
