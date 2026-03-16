<template>
  <div class="about-page">
    <img src="@/assets/unique.png" alt="PROHOOPS Store Logo" class="logo" />
    <div class="border">
      <h1>ABOUT PROHOOPS STORE</h1>
      <p>
        About PROHOOPS Store, your ultimate destination for high-quality basketball clothing. Our store offers a wide
        range of products, from jerseys and shorts to accessories, all designed to enhance your performance on the
        court.
      </p>
      <p>
        At PROHOOPS, we are passionate about basketball and committed to providing our customers with the best products
        and services. Whether you are a professional player or an enthusiast, we have something for everyone.
      </p>
      <p> A web app for finding basketball clothes and using
        <a href="https://vuejs.org/">Vue 3</a>, <a href="https://vuex.vuejs.org/">VueX</a> and
        <a href="https://getbootstrap.com/">Bootstrap 5</a>.
        Created by Do Thanh An - 104182588 and in this project I'm use
        <a href="https://https://firebase.google.com/">FirebaseDB </a>
      </p>

    </div>

  </div>
</template>

<style scoped>
.about-page {
  background-image: url('@/assets/background3.png');
  background-size: cover;
  background-position: center;
  background-color: #f5f5f5;
  padding: 50px 20px;
  text-align: center;
  color: #333;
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
  line-height: 1.6;
  margin-bottom: 20px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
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
  .logo {
    width: 60%;
  }

  h1 {
    font-size: 2em;
  }

  p {
    font-size: 20px;
    line-height: 1.5;
  }
}
</style>
