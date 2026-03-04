import { create } from 'zustand';

interface PresentationState {
    currentSlide: number;
    currentStep: number;
    totalSlides: number;
    stepsPerSlide: Record<number, number>;
    nextStep: () => void;
    prevStep: () => void;
    goToSlide: (slideIndex: number) => void;
    setTotalSlides: (total: number) => void;
    registerSteps: (slideIndex: number, steps: number) => void;
}

export const usePresentationStore = create<PresentationState>((set) => ({
    currentSlide: 0,
    currentStep: 0,
    totalSlides: 24,
    stepsPerSlide: {},

    nextStep: () => set((state) => {
        const slideSteps = state.stepsPerSlide[state.currentSlide] || 0;

        if (state.currentStep < slideSteps) {
            return { currentStep: state.currentStep + 1 };
        }

        if (state.currentSlide < state.totalSlides - 1) {
            return { currentSlide: state.currentSlide + 1, currentStep: 0 };
        }
        return state;
    }),

    prevStep: () => set((state) => {
        if (state.currentStep > 0) {
            return { currentStep: state.currentStep - 1 };
        }
        if (state.currentSlide > 0) {
            const prevSlide = state.currentSlide - 1;
            const prevSlideSteps = state.stepsPerSlide[prevSlide] || 0;
            return { currentSlide: prevSlide, currentStep: prevSlideSteps };
        }
        return state;
    }),

    goToSlide: (slideIndex) => set((state) => {
        if (slideIndex >= 0 && slideIndex < state.totalSlides) {
            return { currentSlide: slideIndex, currentStep: 0 };
        }
        return state;
    }),

    setTotalSlides: (total) => set({ totalSlides: total }),

    registerSteps: (slideIndex, steps) => set((state) => ({
        stepsPerSlide: { ...state.stepsPerSlide, [slideIndex]: steps }
    })),
}));
