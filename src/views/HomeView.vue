<template>
  <div class="home-page">
    <img src="@/assets/unique.png" alt="PROHOOPS Store Logo" class="logo" />
    <div class="border">
      <h1>WELCOME TO OUR STORE</h1>
      <p>
        Visit us today and experience the best in basketball apparel and accessories.</p>
      <p>Our knowledgeable staff is always ready to assist you with any questions or needs.</p>
      <p>Hope you enjoy shopping and find your item.</p>
      <p>Your one-stop shop for all basketball clothing needs.</p>
    </div>

  </div>
</template>

<style scoped>
.home-page {
  background-image: url('@/assets/background2.png');
  background-size: cover;
  background-position: center;
  text-align: center;
  color: white;
  padding: 50px 20px;
  margin-top: 10px;
}

.border {
  border: 3px solid black;
  background-color: white;
  opacity: 0.8;
}

.logo {
  background-color: white;
  border: 5px solid black;
  border-radius: 60%;
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.5);
  width: 25%;
  height: 100%;
  margin-bottom: 20px;
}

h1 {
  color: #000;
  font-size: 3em;
  margin-bottom: 10px;
}

p {
  color: #000;
  font-size: 30px;
}

@media (max-width: 1024px) and (min-width: 769px) {
  .logo {
    width: 45%;
  }

  h1 {
    font-size: 2.8em;
  }

  p {
    font-size: 28px;
  }
}


@media (max-width: 768px) {
  .logo {
    width: 40%;
  }

  h1 {
    font-size: 2.5em;
  }

  p {
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .home-page {
    padding: 30px 10px;
  }

  .logo {
    width: 60%;
  }

  h1 {
    font-size: 2em;
  }

  p {
    font-size: 20px;
  }
}
</style>
