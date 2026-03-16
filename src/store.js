import { createStore } from 'vuex';
import { auth } from './firebase';
import { signInWithEmailAndPassword, signOut } from "firebase/auth";

export default createStore({
    state: {
        user: JSON.parse(localStorage.getItem('user')) || null,
        isLogin: localStorage.getItem('isLogin') === 'true' || false,
    },
    mutations: {
        setLogin(state, user) {
            state.isLogin = true;
            state.user = user;
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('isLogin', 'true');
        },
        setLogout(state) {
            state.isLogin = false;
            state.user = null;
            localStorage.removeItem('user');
            localStorage.setItem('isLogin', 'false');
        }
    },
    actions: {
        async login({ commit }, { email, password }) {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            commit('setLogin', user);
        },
        async logout({ commit }) {
            await signOut(auth);
            commit('setLogout');
        },
    },
});
