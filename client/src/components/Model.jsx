import { useRef, useEffect, useImperativeHandle, forwardRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';

const Model = forwardRef(({ url, currentAnimation, isPlaying, onLoad }, ref) => {
    const group = useRef();
    const hasLoadedRef = useRef(false);
    const { scene, animations } = useGLTF(url);
    const { actions, names } = useAnimations(animations, group);

    // Expose actions and names to parent component
    useImperativeHandle(ref, () => ({
        actions,
        names,
        animations
    }), [actions, names, animations]);

    // Notify parent when animations are loaded - ONLY ONCE
    useEffect(() => {
        if (actions && names && names.length > 0 && onLoad && !hasLoadedRef.current) {
            hasLoadedRef.current = true;
            onLoad(actions, names);
        }
    }, [actions, names, onLoad]);

    // Handle animation changes
    useEffect(() => {
        if (!currentAnimation || !actions[currentAnimation]) {
            console.log('Animation not found:', currentAnimation, 'Available:', Object.keys(actions));
            return;
        }

        console.log('=== Playing Animation ===');
        console.log('Current animation:', currentAnimation);
        console.log('Action exists:', !!actions[currentAnimation]);

        // Stop all other animations
        Object.values(actions).forEach(action => {
            if (action !== actions[currentAnimation]) {
                action.stop();
            }
        });

        // Play the selected animation
        const action = actions[currentAnimation];
        action.reset().fadeIn(0.5).play();

        return () => {
            action.fadeOut(0.5);
        };
    }, [currentAnimation, actions]);

    // Handle play/pause
    useEffect(() => {
        if (!currentAnimation || !actions[currentAnimation]) return;

        const action = actions[currentAnimation];
        if (isPlaying) {
            action.paused = false;
        } else {
            action.paused = true;
        }
    }, [isPlaying, currentAnimation, actions]);

    return (
        <group ref={group}>
            <primitive object={scene} />
        </group>
    );
});

Model.displayName = 'Model';

export default Model;
