<template>
  <div class="sign-up-page-container">
    <h2>SIGNUP</h2>
    <p>Please enter your username:</p>
    <div class="form-group">
      <input type="text" v-model="username" @input="validateUsername" class="form-control" placeholder="Username" />
      <p v-if="usernameError" class="error-message">{{ usernameError }}</p>
    </div>
    <p>Please enter your email:</p>
    <div class="form-group">
      <input type="email" v-model="email" @input="validateEmail" class="form-control" placeholder="Email" />
      <p v-if="emailError" class="error-message">{{ emailError }}</p>
    </div>
    <p>Please enter your password:</p>
    <div class="form-group">
      <input type="password" v-model="password" @input="validatePassword" class="form-control" placeholder="Password" />
      <p v-if="passwordError" class="error-message">{{ passwordError }}</p>
    </div>
    <button class="btn btn-block btn-success button" @click="signUp">
      Sign Up
    </button>
    <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
  </div>
</template>

<script>
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, getDocs, collection, query, where } from 'firebase/firestore';

export default {
  data() {
    return {
      username: '',
      email: '',
      password: '',
      errorMessage: '',
      usernameError: '',
      emailError: '',
      passwordError: '',
      isFormValid: false
    };
  },
  methods: {
    validateUsername() {
      if (!this.username) {
        this.usernameError = 'Username is required.';
      } else if (this.username.length < 4) {
        this.usernameError = 'Username must be at least 4 characters long.';
      } else {
        this.usernameError = '';
      }
      this.checkFormValidity();
    },
    validateEmail() {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!this.email) {
        this.emailError = 'Email is required.';
      } else if (!emailPattern.test(this.email)) {
        this.emailError = 'Invalid email format.';
      } else {
        this.emailError = '';
      }
      this.checkFormValidity();
    },
    validatePassword() {
      const hasUpperCase = /[A-Z]/.test(this.password);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(this.password);
      this.passwordError = '';
      if (!this.password) {
        this.passwordError = 'Password is required.';
      } else if (this.password.length < 8) {
        this.passwordError = 'Password must be at least 8 characters long.';
      } else if (!hasUpperCase) {
        this.passwordError = 'Password must contain at least one uppercase letter.';
      } else if (!hasSpecialChar) {
        this.passwordError = 'Password must contain at least one special character.';
      }
      this.checkFormValidity();
    },
    checkFormValidity() {
      this.isFormValid = !this.usernameError && !this.emailError && !this.passwordError && this.username && this.email && this.password;
    },
    async signUp() {
      // Validate form
      if (!this.isFormValid) {
        this.validateUsername();
        this.validateEmail();
        this.validatePassword();
        return;
      }

      try {

        const usersCollection = collection(db, 'users');
        const q = query(usersCollection, where('username', '==', this.username));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {

          this.errorMessage = 'Username already exists';
        } else {

          const userCredential = await createUserWithEmailAndPassword(auth, this.email, this.password);
          const user = userCredential.user;


          await updateProfile(user, {
            displayName: this.username
          });


          await setDoc(doc(db, 'users', user.uid), {
            username: this.username,
            email: this.email,
            registrationTime: new Date()
          });


          this.signUpSuccess = true;
          this.errorMessage = '';


          setTimeout(() => {
            this.$router.push('/login');
          }, 1000);
        }
      } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
          this.errorMessage = 'Email already in use';
        } else if (error.code === 'auth/weak-password') {
          this.errorMessage = 'Password is too weak';
        } else {
          this.errorMessage = 'Error signing up: ' + error.message;
        }
        console.error('Error signing up:', error);
      }
    }
  },
  watch: {
    username: 'validateUsername',
    email: 'validateEmail',
    password: 'validatePassword'
  }
};
</script>

<style scoped>
.sign-up-page-container {
  max-width: 400px;
  margin: 0 auto;
  border: 3px solid #000;
  margin-top: 38px;
  margin-bottom: 39px;
}

h2 {
  font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
  margin-top: 10px;
}

p {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.form-group {
  padding: 10px;
}

.button {
  margin-bottom: 20px;
}

.success-message {
  color: green;

}

.error-message {
  color: red;
}

@media (max-width: 768px) {
  .sign-up-page-container {
    max-width: 300px;
  }

  h2 {
    font-size: 1.5em;
  }

  .form-group {
    padding: 5px;
  }

  .button {
    width: 100%;
    padding: 10px;
  }
}

@media (max-width: 480px) {
  .sign-up-page-container {
    max-width: 100%;
    padding: 10px;
  }

  h2 {
    font-size: 1.2em;
  }

  .form-group {
    padding: 5px;
  }

  .button {
    width: 100%;
    padding: 8px;
  }
}

</style>
