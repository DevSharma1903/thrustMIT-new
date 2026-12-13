export const applyAdaptiveGrid = () => {
  const width = window.innerWidth;
  if (width <= 1920) {
    document.documentElement.style.removeProperty('--adaptive-root-size');
    return;
  }
  const size = 16 - (16 * (((1920 - width) / 1920) * 100 * 0.6666)) / 100;
  document.documentElement.style.setProperty('--adaptive-root-size', `${size}px`);
};

export default applyAdaptiveGrid;
