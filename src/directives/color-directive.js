export default {
  mounted(el, binding) {
    const originalColor = el.style.color;
    el.style.transition = 'color 0.3s ease';

    el.addEventListener('mouseover', () => {
      el.style.color = binding.value;
    });

    el.addEventListener('mouseout', () => {
      el.style.color = originalColor;
    });
  }
};