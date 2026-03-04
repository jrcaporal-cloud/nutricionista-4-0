import { useEffect, useState } from 'react';
import { usePresentationStore } from '../store/presentationStore';

export function useKeyboardNavigation() {
    const { nextStep, prevStep, goToSlide, totalSlides } = usePresentationStore();
    const [isAnimating, setIsAnimating] = useState(false);

    // We add a tiny cooldown to prevent double-skipping if a button is held down
    const advance = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        nextStep();
        setTimeout(() => setIsAnimating(false), 300); // 300ms cooldown
    };

    const goBack = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        prevStep();
        setTimeout(() => setIsAnimating(false), 300);
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Don't trigger if user is typing in an input (though unlikely in this presentation)
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

            switch (e.key) {
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ':
                case 'Enter':
                    e.preventDefault();
                    advance();
                    break;
                case 'ArrowLeft':
                case 'ArrowUp':
                case 'Backspace':
                    e.preventDefault();
                    goBack();
                    break;
                case 'Home':
                    e.preventDefault();
                    goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    goToSlide(totalSlides - 1);
                    break;
                // Optional numerical direct jumping 1-9
                case '1': case '2': case '3': case '4': case '5':
                case '6': case '7': case '8': case '9':
                    // Convert '1' to index 0, '2' to index 1, etc.
                    const target = parseInt(e.key) - 1;
                    if (target < totalSlides) {
                        goToSlide(target);
                    }
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isAnimating, nextStep, prevStep, goToSlide, totalSlides]);

    return null;
}
