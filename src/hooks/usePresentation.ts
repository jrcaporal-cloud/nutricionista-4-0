import { useEffect } from 'react';
import { usePresentationStore } from '../store/presentationStore';

export function usePresentation(totalStepsInCurrentSlide: number = 0) {
    const {
        currentSlide,
        currentStep,
        totalSlides,
        registerSteps
    } = usePresentationStore();

    useEffect(() => {
        registerSteps(currentSlide, totalStepsInCurrentSlide);
    }, [currentSlide, totalStepsInCurrentSlide]);

    return { currentSlide, currentStep, totalSlides };
}
