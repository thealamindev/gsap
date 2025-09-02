gsap.to(".card", {
  opacity: 1,
  scale: 1,
  duration: 10,

  onComplete: () => {
    gsap.to(".card", {
      y: -20,
      yoyo: true,
      repeat: -1,
      duration: 0.5,
    });
  },
  
});
