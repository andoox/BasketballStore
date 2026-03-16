<template>
    <div class="profile-container">
        <div class="card">
            <div class="card-header">
                <h1 v-color="'red'">Profile</h1>
            </div>
            <div class="card-body">
                <div class="profile-picture">
                    <img :src="user.photoURL || defaultProfilePicture" alt="Profile Picture" class="rounded-circle">
                </div>
                <div class="profile-info">
                    <p><strong>Username:</strong> {{ user.displayName || 'N/A' }}</p>
                    <p><strong>Email:</strong> {{ user.email }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapState } from 'vuex';

export default {
    name: 'ProfilePage',
    computed: {
        ...mapState(['user']),
    },
    data() {
        return {
            defaultProfilePicture: require('@/assets/ava.png'),
        };
    },
};
</script>

<style scoped>
.profile-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    background-image: url("../assets/background.png");
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;

}

.card {
    width: 400px;
    margin: 20px;
    margin-top: 66px;
    margin-bottom: 65px;
}

.card-header {
    background-color: goldenrod;
    color: white;
    text-align: center;
    padding: 10px;
}

.card-body {
    padding: 20px;
    text-align: center;
}

.profile-picture {
    margin-bottom: 20px;
}

.profile-picture img {
    width: 150px;
    height: 150px;
}

.profile-info p {
    margin: 10px 0;
}

@media (max-width: 768px) {
    .card {
        max-width: 300px;
    }

    .profile-picture img {
        width: 120px;
        height: 120px;
    }
}

@media (max-width: 480px) {
    .card {
        width: 90%;
        max-width: 280px;
    }

    .profile-picture img {
        width: 100px;
        height: 100px;
    }
}
</style>